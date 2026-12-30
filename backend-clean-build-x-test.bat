rem @echo off

rem Gradle Wrapper(gradlew.bat) 로 각 서비스를 빌드한다. (JDK 17 이상 필요)

setlocal
if not defined JAVA_HOME if exist "\eGovCI-5.0.0-Windows-64bit\bin\jdk-17.0.17+10\bin\java.exe" set "JAVA_HOME=\eGovCI-5.0.0-Windows-64bit\bin\jdk-17.0.17+10"

call backend/config/gradlew.bat -p backend/config clean build -x test

call backend/discovery/gradlew.bat -p backend/discovery clean build -x test

call backend/apigateway/gradlew.bat -p backend/apigateway clean build -x test

call backend/user-service/gradlew.bat -p backend/user-service clean build -x test

call backend/portal-service/gradlew.bat -p backend/portal-service clean build -x test

call backend/board-service/gradlew.bat -p backend/board-service clean build -x test

call backend/reserve-check-service/gradlew.bat -p backend/reserve-check-service clean build -x test

call backend/reserve-item-service/gradlew.bat -p backend/reserve-item-service clean build -x test

call backend/reserve-request-service/gradlew.bat -p backend/reserve-request-service clean build -x test
