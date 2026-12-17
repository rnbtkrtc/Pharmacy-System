#!/bin/bash

echo "Starting Client and Server..."

cd server
npm start &
cd ../client
npm run dev &
wait
