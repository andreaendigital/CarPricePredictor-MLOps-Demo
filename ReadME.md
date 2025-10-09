Modo de prueba para los endpoints

Levantar aplicacion con:

py app.py

Primero hay 3 funciones de momento como endpoints

GET Precio actual

Muestra el precio actual de un vehiculo ingresado

Prueba de endpoint en la terminal con:

curl "http://localhost:5000/precio_actual?model_year=2018&age=7&fuel_type=Gasoline&transmission=Automatic&clean_title=1"

GET Precio futuro

Muestra el precio futuro de un vehiculo ingresado

Prueba de endpoint en la terminal con:

curl "http://localhost:5000/prediccion_futura?model_year=2018&age=7&fuel_type=Gasoline&transmission=Automatic&clean_title=1"

POST Ingresar Vehiculo

El usuario puede ingresar su propio vehiculo a la venta para que este sea parte de la plataforma.

Prueba de endpoint en la terminal con:

curl -X POST http://localhost:5000/publicar_vehiculo -H "Content-Type: application/json" -d "{\"model_year\": 2020, \"age\": 5, \"fuel_type\": \"Gasoline\", \"transmission\": \"Automatic\", \"clean_title\": 1, \"precio\": 25000000}"