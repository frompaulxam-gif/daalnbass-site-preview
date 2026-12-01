#!/bin/zsh
# Opens the Daal & Bass concept on a local web server (no caching), so episodes play in the page.
cd "$(dirname "$0")"
PORT=8744
open "http://localhost:$PORT/" &
python3 serve.py $PORT
