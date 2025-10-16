/*
Created by : Balwant Singh
*/


cd /usercode/YOGA_HOME
# Run in two terminals, or use the root script with concurrently
npm --prefix server run dev
npm --prefix client start

# Root scripts to run both in one terminal
# Start both (server + client) together
cd /usercode/YOGA_HOME
npm i
npm run dev

npm run build
