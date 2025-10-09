import pytest
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'backend'))

from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_home_endpoint(client):
    """Test the home endpoint returns correct response"""
    response = client.get('/')
    assert response.status_code == 200
    data = response.get_json()
    assert 'message' in data
    assert 'endpoints' in data

def test_precio_actual_endpoint(client):
    """Test current price prediction endpoint"""
    response = client.get('/precio_actual?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1')
    assert response.status_code == 200
    data = response.get_json()
    assert 'precio_actual_estimado' in data
    assert 'datos' in data

def test_precio_actual_missing_params(client):
    """Test current price endpoint with missing parameters"""
    response = client.get('/precio_actual?model_year=2020')
    assert response.status_code == 400
    data = response.get_json()
    assert 'error' in data

def test_prediccion_futura_endpoint(client):
    """Test future price prediction endpoint"""
    response = client.get('/prediccion_futura?model_year=2020&age=4&fuel_type=Gasoline&transmission=Automatic&clean_title=1&meses=12')
    assert response.status_code == 200
    data = response.get_json()
    assert 'precio_actual_estimado' in data
    assert 'precio_estimado_futuro' in data
    assert 'meses' in data

def test_publicar_vehiculo_endpoint(client):
    """Test vehicle publishing endpoint"""
    vehicle_data = {
        "model_year": 2020,
        "age": 4,
        "fuel_type": "Gasoline",
        "transmission": "Automatic",
        "clean_title": 1,
        "precio": 25000000
    }
    response = client.post('/publicar_vehiculo', json=vehicle_data)
    assert response.status_code == 201
    data = response.get_json()
    assert 'vehiculo_id' in data
    assert 'precio_recomendado_modelo' in data