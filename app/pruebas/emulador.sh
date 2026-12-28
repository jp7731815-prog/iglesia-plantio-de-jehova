#!/bin/bash
# Instala la app en un Android simulado, la abre y revisa los avisos con la app cerrada
A=mx.plantiodejehova.app; mkdir -p salida; adb install -r apk/IglesiaPlantioDeJehova.apk
# Reintenta: en un emulador nuevo se actualizan los servicios de Google y Android cierra las apps que los usan
for n in 1 2 3 4; do
  adb logcat -c; adb shell am start -W -n $A/mx.misapps.MainActivity > salida/app.txt 2>&1; sleep 18; adb exec-out screencap -p > salida/app.png
  adb logcat -d | grep -E "AndroidRuntime|FATAL|chromium|$A" | tail -60 >> salida/app.txt; vivo=$(adb shell pidof $A)
  grep -qE "FATAL EXCEPTION|Fatal signal|Uncaught" salida/app.txt && break; [ -n "$vivo" ] && break
done
[ -z "$vivo" ] && mal=1; grep -qE "FATAL EXCEPTION|Fatal signal|Uncaught" salida/app.txt && mal=1
# La pantalla de bienvenida solo aparece si la Biblia cargó
adb shell uiautomator dump /sdcard/v.xml >/dev/null 2>&1; adb shell cat /sdcard/v.xml | grep -o "Bienvenido" | head -1 > salida/avisos.txt; grep -q Bienvenido salida/avisos.txt || mal=1
adb root; sleep 5; adb wait-for-device; adb shell pm grant $A android.permission.POST_NOTIFICATIONS; adb shell am force-stop $A
CONF=$(node pruebas/aviso.mjs preparar) || mal=1; sleep 2
adb shell "am start-foreground-service -n $A/mx.misapps.Enlace --es conf '$CONF'" >> salida/avisos.txt 2>&1; sleep 15
node pruebas/aviso.mjs mandar >> salida/avisos.txt 2>&1; sleep 8
adb shell dumpsys notification --noredact | grep -E "android.(title|text)=" | sort -u >> salida/avisos.txt
adb shell cmd statusbar expand-notifications; sleep 2; adb exec-out screencap -p > salida/avisos.png
grep -q "Cadena de oración: Por los enfermos" salida/avisos.txt && grep -q "Petición de Marisol" salida/avisos.txt || mal=1
grep -q "Aviso viejo" salida/avisos.txt && mal=1
if [ -n "$mal" ]; then T=error; else T=notice; fi
echo "::$T title=emulador::$( (tail -n 12 salida/app.txt | cut -c1-250; cat salida/avisos.txt) | sed 's/%/%25/g' | awk '{printf "%s%%0A", $0}')"
exit ${mal:-0}
