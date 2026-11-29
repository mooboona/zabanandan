#!/bin/bash
# Compare .env values against user-provided candidates WITHOUT printing any value.
# Usage: tmp-cmp.sh <file-with-candidate-github-token> <file-with-candidate-bot-token> <file-with-candidate-chatid>
set -u
cd /home/z/my-project
GH_CUR=$(grep '^GITHUB_TOKEN=' .env | cut -d= -f2-)
TG_CUR=$(grep '^TELEGRAM_BOT_TOKEN=' .env | cut -d= -f2-)
CH_CUR=$(grep '^TELEGRAM_CHAT_ID=' .env | cut -d= -f2-)
GH_NEW=$(cat "$1"); TG_NEW=$(cat "$2"); CH_NEW=$(cat "$3")
[ "$GH_CUR" = "$GH_NEW" ] && echo "GH: same" || echo "GH: different"
[ "$TG_CUR" = "$TG_NEW" ] && echo "TG: same" || echo "TG: different"
[ "$CH_CUR" = "$CH_NEW" ] && echo "CHATID: same" || echo "CHATID: different"
