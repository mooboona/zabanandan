#!/bin/bash
# Demo-lesson walker: same as tmp-walker but for the --session demo browser.
S=${1:-demo}
MAX=${2:-20}
for ((i=1;i<=MAX;i++)); do
  agent-browser --session "$S" snapshot -i > /tmp/snap.txt 2>&1
  if grep -q 'textbox' /tmp/snap.txt; then echo "INPUT STEP"; exit 0; fi
  NB=$(grep -E 'button' /tmp/snap.txt | grep -vE 'خروج از درس|شنیدن تلفظ|Open Next.js|Notifications|قبلی|ادامه|پایان درس' | head -8)
  if [ -n "$NB" ]; then echo "EXERCISE STEP:"; echo "$NB"; exit 0; fi
  REF=$(grep -E 'ادامه|پایان درس' /tmp/snap.txt | grep -oE 'ref=e[0-9]+' | head -1 | cut -d= -f2)
  if [ -z "$REF" ]; then echo "NO CONTINUE"; exit 1; fi
  agent-browser --session "$S" click "@$REF" >/dev/null 2>&1
  sleep 1.2
done
echo "MAX REACHED"
