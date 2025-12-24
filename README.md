Install Following things

Nodejs
MongoDB compass, shel and server either through their site rhough msi or exe
or you can use chocolatey through powershell(preferred by me)

For powershell through choco (assuming choco installed) do the following :- 

See first if u have access in executionpolicy

GEt-ExecutionPolicy

if remoteSigned then 

Set-ExecutionPolicy Unrestricted -Scope CurrentUser -Force

Use that to turn to unrestricted

then choco install mongosh and its other programs u can check on choco website

after that add to their path

Add Them to the path

navigate inside backend install all the dependencies provided in packaeg-json

navigate through fronend and install all dependiecnes presetn inside its package-json

after that npm run dev inside frontend to run frontend'

and npm start onside backend to run backend 

do that in 2 speerate terminals
