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
# where some words are on the screen, or nothing
at() {
  adb shell rm -f /sdcard/ui.xml; adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 || true
  adb shell cat /sdcard/ui.xml | python3 -I -c '
import re, sys
m = re.search(r"text=\"" + re.escape(sys.argv[1]) + r"[^>]*?bounds=\"\[(\d+),(\d+)\]\[(\d+),(\d+)\]\"", sys.stdin.read())
if m: a, b, c, d = map(int, m.groups()); print((a + c) // 2, (b + d) // 2)' "$1" || true
}
xy=$(at "Try pretend hits")
echo "Try pretend hits at: ${xy:-not found}"
if [ -n "$xy" ]; then adb shell input tap $xy; sleep 2; shot waiting
  # a pretend game: each hit comes up by itself, and three seconds later the play
  for i in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16; do sleep 1; shot game$i; done
  adb shell dumpsys gfxinfo com.steele.family | grep -iE 'Total frames|Janky|percentile' | head -8 || true
  # back from the play to the field, and to the hit
  adb shell input swipe 60 200 330 200 250; sleep 1; shot field; adb shell input swipe 60 200 330 200 250; sleep 1; shot hit
  # on to the third out
  for i in 1 2 3 4 5 6 7 8 9 10 11 12 13; do sleep 2; shot later$i; done
fi
# the same pretend hits as a bucket round: the hit, the field, and no third page
adb shell am force-stop com.steele.family; adb shell am start -W -n com.steele.family/.CageActivity --ez pretend-bucket true; sleep 7; shot bucket-hit; sleep 4; shot bucket-hit-later
adb shell input swipe 330 200 60 200 250; sleep 2; shot bucket-field; adb shell input swipe 330 200 60 200 250; sleep 2; shot bucket-field-still; adb shell input swipe 60 200 330 200 200; sleep 1
# looking back at earlier nights: under tonight's hits, then a night, then a hitter
for i in 1 2 3 4 5 6; do
  adb shell input swipe 192 320 192 60 300; sleep 1
  xy=$(at "Saved hits"); [ -n "$xy" ] && adb shell input tap $xy && sleep 2 && [ -n "$(at "Pretend nights")" ] && break
done
echo "Saved hits at: ${xy:-not found}"
if [ -n "$xy" ]; then
  shot nights; adb shell input tap 192 220; sleep 2; shot night; adb shell input tap 192 220; sleep 2; shot hitter
  adb shell input swipe 192 320 192 60 300; sleep 2; shot spray; adb shell input swipe 192 330 192 40 300; sleep 2; shot swings; adb shell input swipe 90 200 380 200 700; sleep 2; shot back
  adb shell input swipe 90 200 380 200 250; sleep 2; shot back2; adb shell input keyevent KEYCODE_BACK; sleep 2
fi
adb shell am force-stop com.steele.family
# LYBS Quick Look on made-up numbers: the three faces, one face's details, and back
# (off the network first: opening it online would leave a nameless sign-in at the league's real Dashboard on every run)
adb shell svc wifi disable; adb shell svc data disable; sleep 3
adb shell input keyevent KEYCODE_HOME; adb shell am start -W -n com.steele.family/.QuickLookActivity; sleep 6; shot quick-letters
xy=$(at "Try made-up numbers"); echo "Try made-up numbers at: ${xy:-not found}"
if [ -n "$xy" ]; then adb shell input tap $xy; sleep 3; shot quick-signups
  adb shell input swipe 330 200 60 200 250; sleep 2; shot quick-clinics; adb shell input swipe 330 200 60 200 250; sleep 2; shot quick-sponsors
  adb shell input tap 192 190; sleep 2; shot quick-details; adb shell input swipe 90 200 380 200 250; sleep 2; shot quick-back
fi
adb logcat -d | grep -A25 'FATAL EXCEPTION' | head -60 || true
adb shell dumpsys activity services com.steele.family | grep -m1 -i CageService || echo "the listening service isn't running"
! adb logcat -d | grep -q 'FATAL EXCEPTION'
