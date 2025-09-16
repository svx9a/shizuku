@echo off
mkdir C:\Users\Administrator\Desktop\WrathHub 2>nul
cd C:\Users\Administrator\Desktop\WrathHub

:: Setup and Autoupdate Environment
if exist venv rmdir /s /q venv
python -m venv venv
call C:\Users\Administrator\Desktop\WrathHub\venv\Scripts\activate
pip install --upgrade pip -q
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu118 -q
pip install -r requirements.txt -q || echo. > requirements.txt
pip install requests -q
npm install @opensea/seaport -q || echo Installing Node deps & npm init -y & npm install @opensea/seaport

:: Launch Autonomous Daemon with Auto-Restart
:daemonLoop
set COMMANDLINE_ARGS=--skip-python-version-check --skip-torch-cuda-test --no-half --precision full --theme dark --daemon --api
start /b python webui.py %COMMANDLINE_ARGS% > daemon.log 2>&1
echo 🧬 SV9 WRATH DAEMON ONLINE! ᛋᛋᛝᛞ
timeout /t 5

:: Autonomous Art Generation Loop
:artLoop
for /l %%i in (1,1,100) do (
  echo Generating Wrath Deity %%i...
  (
  echo import requests, time
  echo while True:
  echo     try:
  echo         payload = {"prompt": "Cyberpunk wrath deity with ᛋᛋᛝᛞ glyphs, dark Thailand night, September 16, 2025", "steps": 20, "cfg_scale": 7.5, "seed": %%i}
  echo         response = requests.post("http://localhost:7860/sdapi/v1/txt2img", json=payload)
  echo         with open("wrath_deity_%%i.png", "wb") as f: f.write(response.content)
  echo         print("Art %%i Generated: wrath_deity_%%i.png")
  echo         time.sleep(10)  # 10s cooldown
  echo         break
  echo     except: time.sleep(5)
  ) > temp.py
  python temp.py
  del temp.py
)

:: Autonomous NFT Deployment Loop
:nftLoop
for /l %%j in (1,1,100) do (
  echo Deploying Wrath NFT %%j...
  (
  echo const { Seaport } = require('@opensea/seaport');
  echo const glyphMap = { 'W': 'ᚹ', 'R': 'ᚱ', 'T': 'ᛏ' };
  echo function encodeGlyphs(text) { return text.split('').map(c => glyphMap[c.toUpperCase()] || c).join(''); }
  echo
  echo async function wrathDrop() {
  echo     const seaport = new Seaport({ apiKey: process.env.OPENSEA_API_KEY });
  echo     for (let i = 1; i <= 30; i++) {
  echo         await seaport.createOrder({
  echo             asset: { tokenId: i+((%%j-1)*30), tokenAddress: process.env.CONTRACT, imageUrl: `https://vpn.velrion.local/wrath_deity_${i}.png` },
  echo             accountAddress: process.env.WALLET,
  echo             startAmount: 0.01
  echo         });
  echo     }
  echo     console.log('Wrath NFT Batch %%j Deployed!');
  echo }
  echo
  echo wrathDrop();
  ) > wrathDrop.js
  node wrathDrop.js
  timeout /t 15  # 15s cooldown
)

:: Auto-Restart on Failure
taskkill /im python.exe /f >nul 2>&1
taskkill /im node.exe /f >nul 2>&1
timeout /t 5
goto daemonLoop

:: Exit on Ctrl+C
echo Wrath Hub Autonomous Mode Complete! Press any key to stop...
pause >nul