#!/usr/bin/env bash
# Run by .github/workflows/dugout-screen.yml with an old Wear OS watch emulator on: puts the Steele Family watch app on it
# with the code Dugout on the phone uses (OldWatchInstallTest), then opens Cage Night, starts pretend hits and prints screenshots.
set -euo pipefail
cd "$(dirname "$0")/.."
export WATCH_APK="$PWD/family/build/outputs/apk/debug/family-debug.apk" WATCH_VERSION=777 DUGOUT_VERSION=777
adb devices; adb shell getprop ro.build.version.release
./gradlew --no-daemon :phone:testDebugUnitTest --tests '*OldWatchInstallTest' --rerun
shot() { adb exec-out screencap -p > /tmp/w.png; echo "SCREENSHOT BEGIN $1"; base64 -w 0 /tmp/w.png; echo; echo "SCREENSHOT END"; }
adb logcat -c || true # an old watch sometimes refuses this, and it only tidies the log
adb shell input keyevent KEYCODE_WAKEUP
adb shell am start -W -n com.steele.family/.CageActivity
sleep 8; shot open
adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || true
xy=$(adb shell cat /sdcard/ui.xml | python3 -I -c '
import re, sys
m = re.search(r"text=\"Try pretend hits\"[^>]*?bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"", sys.stdin.read())
if m: a, b, c, d = map(int, m.groups()); print((a + c) // 2, (b + d) // 2)' || true)
echo "Try pretend hits at: ${xy:-not found}"
if [ -n "$xy" ]; then adb shell input tap $xy; sleep 3; shot waiting; sleep 6; shot hit; sleep 27; shot later; fi
adb logcat -d | grep -A25 'FATAL EXCEPTION' | head -60 || true
adb shell dumpsys activity services com.steele.family | grep -m1 -i CageService || echo "the listening service isn't running"
! adb logcat -d | grep -q 'FATAL EXCEPTION'
