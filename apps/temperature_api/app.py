import flask
import random
from datetime import datetime, timezone
import psycopg2
import os

app = flask.Flask(__name__)  

conn = psycopg2.connect(
    dbname=os.environ['POSTGRES_DB'],
    user=os.environ['POSTGRES_USER'],
    password=os.environ['POSTGRES_PASS'],
    host=os.environ['POSTGRES_HOST'],
    port=os.environ['POSTGRES_PORT']
)

@app.get('/temperature')
def get_temp():
    location = flask.request.args.get('location')
    if not location:
        flask.abort(400, description="location is required")

    query = '''
		SELECT id, name, type, location, value, unit, status, last_updated
		FROM sensors
		WHERE location = %s
        ORDER BY last_updated DESC
    '''

    cur = conn.cursor()
    cur.execute(query, (location,))
    row = cur.fetchone()
    cur.close()

    if row is None:
        flask.abort(404, description="location not found")
    
    (sensor_id, name, sensor_type, location, value, unit, status, last_updated) = row

    resp = {
        'value': random.random() * 100,
        'unit': unit,
        'timestamp': last_updated.isoformat(timespec='seconds'),
        'location': location,
        'status': status,
        'sensor_id': str(sensor_id),
        'sensor_type': sensor_type,
        'description': name,
    }

    return resp

@app.get('/temperature/<sensor_id>')
def get_temp_id(sensor_id):
    query = '''
		SELECT id, name, type, location, value, unit, status, last_updated
		FROM sensors
		WHERE id = %s
        ORDER BY last_updated DESC
    '''

    cur = conn.cursor()
    cur.execute(query, (sensor_id,))
    row = cur.fetchone()
    cur.close()

    if row is None:
        flask.abort(404, description="location not found")
    
    (sensor_id, name, sensor_type, location, value, unit, status, last_updated) = row

    resp = {
        'value': random.random() * 100,
        'unit': unit,
        'timestamp': last_updated.isoformat(timespec='seconds'),
        'location': location,
        'status': status,
        'sensor_id': str(sensor_id),
        'sensor_type': sensor_type,
        'description': name,
    }

    return resp

if __name__ == '__main__':
    app.run()

    conn.close()
