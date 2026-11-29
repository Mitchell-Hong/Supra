Need two terminals -- one for backend, one for frontend
BACK END (Terminal 1)
------------------------
    cd backend
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    python manage.py migrate
    python manage.py runserver

api running at:  http://127.0.0.1:8000/api/


FRONT END (Terminal 2)
-------------------------
Open a second termina
    cd frontend
    npm install
    npm run dev


Go to http://localhost:5173 in Chrome.

Both terminals must stay running. The front end sends all /api
requests to the back end on port 8000.