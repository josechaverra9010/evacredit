from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_mysqldb import MySQL
import time
import hashlib
import re

app = Flask(__name__)

# ====================================================================
# 1. CONFIGURACIÓN DE LA BASE DE DATOS MySQL
# ====================================================================
app.config['MYSQL_HOST'] = 'localhost'     
app.config['MYSQL_USER'] = 'root'
app.config['MYSQL_PASSWORD'] = ''
app.config['MYSQL_DB'] = 'ebacredits_db'
app.config['MYSQL_CURSORCLASS'] = 'DictCursor'

mysql = MySQL(app)
CORS(app, resources={r"/api/*": {"origins": "*"}})

def hash_password(password):
    """Simula el hasheo de contraseña con SHA256."""
    return hashlib.sha256(password.encode('utf-8')).hexdigest()

# ====================================================================
# 2. ENDPOINT DE REGISTRO (/api/register)
# ====================================================================
@app.route('/api/register', methods=['POST'])
def register():
    """Registra un nuevo usuario en la base de datos."""
    time.sleep(1.0)
    
    data = request.get_json()
    nombre_completo = data.get('nombre')
    apellido = data.get('apellido')
    email = data.get('email')
    telefono = data.get('telefono')
    password = data.get('password')
    tipo_documento = data.get('tipo_documento')
    numero_documento = data.get('numero_documento')

    # 1. Validación de campos obligatorios
    if not nombre_completo:
        return jsonify({"detail": "El nombre es obligatorio"}), 400
    
    if not apellido:
        return jsonify({"detail": "El apellido es obligatorio"}), 400
    
    if not email:
        return jsonify({"detail": "El correo electrónico es obligatorio"}), 400
    
    if not telefono:
        return jsonify({"detail": "El teléfono es obligatorio"}), 400
    
    if not password:
        return jsonify({"detail": "La contraseña es obligatoria"}), 400
    
    if not tipo_documento:
        return jsonify({"detail": "El tipo de documento es obligatorio"}), 400
    
    if not numero_documento:
        return jsonify({"detail": "El número de documento es obligatorio"}), 400

    # 2. Validación de formato de email
    if not re.match(r"[^@]+@[^@]+\.[^@]+", email):
        return jsonify({"detail": "El formato del correo electrónico es inválido"}), 400

    # 3. Validación de teléfono (exactamente 10 dígitos)
    if not re.match(r"^\d{10}$", telefono):
        return jsonify({"detail": "El teléfono debe tener exactamente 10 dígitos numéricos"}), 400

    # 4. Validación de número de documento (solo números)
    if not re.match(r"^\d+$", numero_documento):
        return jsonify({"detail": "El número de documento debe contener solo números"}), 400

    # 5. Validación de contraseña (mínimo 6 caracteres)
    if not re.match(r"^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$", password):
     return jsonify({
        "detail": "La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un carácter especial."}), 400
    # Combinar nombre y apellido
    nombre_completo_db = f"{nombre_completo} {apellido}"
    hashed_password = hash_password(password)

    try:
        cur = mysql.connection.cursor()

        # Verificar si el email ya existe
        cur.execute("SELECT id FROM usuarios WHERE email = %s", [email])
        if cur.fetchone():
            cur.close()
            return jsonify({"detail": "El correo electrónico ya está registrado"}), 409

        # Verificar si el número de documento ya existe
        cur.execute("SELECT id FROM usuarios WHERE numero_documento = %s", [numero_documento])
        if cur.fetchone():
            cur.close()
            return jsonify({"detail": "El número de documento ya está registrado"}), 409

        # Insertar el nuevo usuario
        sql = """
            INSERT INTO usuarios (nombre, email, telefono, password_hash, tipo_documento, numero_documento, activo, rol) 
            VALUES (%s, %s, %s, %s, %s, %s, TRUE, 'cliente')
        """
        cur.execute(sql, (nombre_completo_db, email, telefono, hashed_password, tipo_documento, numero_documento))
        
        mysql.connection.commit()
        cur.close()
        
        return jsonify({
            "message": "Usuario registrado exitosamente. Ya puedes iniciar sesión.",
            "email": email
        }), 201
        
    except Exception as e:
        print(f"==========================================")
        print(f"       *** ERROR AL REGISTRAR USUARIO *** ")
        print(f"==========================================")
        print(f"Error detallado: {e}")
        return jsonify({"detail": "Error interno del servidor al registrar. Revisa la consola del backend."}), 500


# ====================================================================
# 3. ENDPOINT DE LOGIN (/api/login)
# ====================================================================
@app.route('/api/login', methods=['POST'])
def login():
    """
    Maneja la lógica de autenticación, consulta el rol y prepara la respuesta.
    """
    time.sleep(1.5)

    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"detail": "Faltan email o contraseña"}), 400

    try:
        cur = mysql.connection.cursor()
        
        sql_select = "SELECT id, nombre, email, password_hash, activo, rol FROM usuarios WHERE email = %s"
        cur.execute(sql_select, [email])
        user_data = cur.fetchone()
        cur.close()

        if user_data is None:
            return jsonify({"detail": "Credenciales incorrectas o cuenta no existe"}), 401
        
        if hash_password(password) != user_data['password_hash']:
            return jsonify({"detail": "Credenciales incorrectas o cuenta inactiva"}), 401

        if not user_data['activo']:
            return jsonify({"detail": "Credenciales incorrectas o cuenta inactiva"}), 401
        
        access_token = f"jwt_simulado_{user_data['id']}_{int(time.time())}"
        
        usuario_info = {
            "id": user_data["id"],
            "email": user_data["email"],
            "nombre": user_data["nombre"],
            "rol": user_data["rol"]
        }

        return jsonify({
            "message": "Login exitoso",
            "access_token": access_token,
            "usuario": usuario_info
        }), 200

    except Exception as e:
        print(f"==========================================")
        print(f"       *** ERROR DE CONEXIÓN A MySQL *** ")
        print(f"==========================================")
        print(f"Error detallado: {e}")
        return jsonify({"detail": "Error interno del servidor. Revisa la consola del backend."}), 500

# =============================================
#  ENDPOINT: Datos completos del Dashboard
# =============================================
@app.route("/api/dashboard/<int:user_id>", methods=["GET"])
def dashboard_data(user_id):
    try:
        cur = mysql.connection.cursor()

        # 1. Créditos del usuario
        sql_creditos = """
            SELECT sc.id, sc.monto_solicitado, sc.plazo_meses, sc.tasa_interes_anual AS tasa_interes,
                   sc.estado, c.nombre AS tipo_nombre
            FROM solicitudes_credito sc
            JOIN creditos c ON sc.credito_id = c.id
            WHERE sc.usuario_id = %s
        """
        cur.execute(sql_creditos, [user_id])
        creditos = cur.fetchall()

        total_creditos = sum(c["monto_solicitado"] for c in creditos) if creditos else 0

        # 2. Inversiones del usuario
        sql_inversiones = """
            SELECT iu.id, iu.monto_invertido, iu.rentabilidad_actual,
                   iu.fecha_inversion, pi.rentabilidad_anual, pi.nombre AS producto_nombre
            FROM inversiones_usuario iu
            JOIN productos_inversion pi ON iu.producto_id = pi.id
            WHERE iu.usuario_id = %s
        """
        cur.execute(sql_inversiones, [user_id])
        inversiones = cur.fetchall()

        total_inversiones = sum(inv["monto_invertido"] for inv in inversiones) if inversiones else 0

        # 3. Score simulado
        score = 700 + (len(inversiones) * 3) + (len(creditos) * 2)

        response = {
            "totalCreditos": total_creditos,
            "totalInversiones": total_inversiones,
            "creditos": creditos,
            "inversiones": inversiones,
            "score": score
        }

        cur.close()
        return jsonify(response), 200

    except Exception as e:
        print("Error dashboard:", e)
        return jsonify({"detail": "Error al obtener dashboard"}), 500


# =============================================
#  LISTA DE PRODUCTOS DE CRÉDITO
# =============================================
@app.route("/api/creditos", methods=["GET"])
def listar_creditos():
    try:
        cur = mysql.connection.cursor()
        cur.execute("SELECT * FROM creditos WHERE activo = 1")
        data = cur.fetchall()
        cur.close()
        return jsonify(data), 200
    except:
        return jsonify({"detail": "Error interno al obtener créditos"}), 500


# =============================================
#  LISTA DE PRODUCTOS DE INVERSIÓN
# =============================================
@app.route("/api/inversiones", methods=["GET"])
def listar_inversiones():
    try:
        cur = mysql.connection.cursor()
        cur.execute("SELECT * FROM productos_inversion WHERE activo = 1")
        data = cur.fetchall()
        cur.close()
        return jsonify(data), 200
    except:
        return jsonify({"detail": "Error interno al obtener inversiones"}), 500


# =============================================
#  CREAR SOLICITUD DE CRÉDITO
# =============================================
@app.route("/api/solicitar-credito", methods=["POST"])
def solicitar_credito():
    data = request.get_json()

    usuario_id = data.get("usuario_id")
    credito_id = data.get("credito_id")
    monto = data.get("monto")
    plazo = data.get("plazo")

    if not all([usuario_id, credito_id, monto, plazo]):
        return jsonify({"detail": "Faltan datos"}), 400

    try:
        cur = mysql.connection.cursor()

        # obtener tasa por defecto
        cur.execute("SELECT tasa_defecto FROM creditos WHERE id = %s", [credito_id])
        tasa = cur.fetchone()["tasa_defecto"]

        sql = """
            INSERT INTO solicitudes_credito (usuario_id, credito_id, monto_solicitado, plazo_meses, 
            tasa_interes_anual, estado)
            VALUES (%s, %s, %s, %s, %s, 'pendiente')
        """
        cur.execute(sql, (usuario_id, credito_id, monto, plazo, tasa))
        mysql.connection.commit()

        cur.close()
        return jsonify({"message": "Solicitud enviada correctamente"}), 201

    except Exception as e:
        print("Error solicitud:", e)
        return jsonify({"detail": "Error al crear solicitud"}), 500


# =============================================
#  CREAR INVERSIÓN DEL USUARIO
# =============================================
@app.route("/api/crear-inversion", methods=["POST"])
def crear_inversion():
    data = request.get_json()

    usuario_id = data.get("usuario_id")
    producto_id = data.get("producto_id")
    monto = data.get("monto")

    if not all([usuario_id, producto_id, monto]):
        return jsonify({"detail": "Faltan datos"}), 400

    try:
        cur = mysql.connection.cursor()

        sql = """
            INSERT INTO inversiones_usuario (usuario_id, producto_id, monto_invertido)
            VALUES (%s, %s, %s)
        """
        cur.execute(sql, (usuario_id, producto_id, monto))
        mysql.connection.commit()

        cur.close()
        return jsonify({"message": "Inversión creada con éxito"}), 201

    except Exception as e:
        print("Error inversión:", e)
        return jsonify({"detail": "Error al crear inversión"}), 500


# =============================================
#  GUARDAR LEAD
# =============================================
@app.route("/api/lead", methods=["POST"])
def guardar_lead():
    data = request.get_json()
    email = data.get("email")
    nombre = data.get("nombre")
    interes = data.get("interes")

    if not email or not interes:
        return jsonify({"detail": "Faltan datos"}), 400

    try:
        cur = mysql.connection.cursor()
        sql = "INSERT INTO leads (email, nombre, interes) VALUES (%s, %s, %s)"
        cur.execute(sql, (email, nombre, interes))
        mysql.connection.commit()
        cur.close()

        return jsonify({"message": "Lead guardado"}), 201

    except:
        return jsonify({"detail": "Error al guardar lead"}), 500


# =============================================
#  PAGOS DEL CRÉDITO (Simulado)
# =============================================
@app.route("/api/credito/<int:credito_id>/pagos", methods=["GET"])
def pagos_credito(credito_id):
    pagos = [
        {"cuota": 1, "fecha": "2025-01-15", "valor": 250000, "estado": "pagado"},
        {"cuota": 2, "fecha": "2025-02-15", "valor": 250000, "estado": "pagado"},
        {"cuota": 3, "fecha": "2025-03-15", "valor": 250000, "estado": "pendiente"},
    ]
    return jsonify(pagos), 200

# ====================================================================
# 4. INICIO DEL SERVIDOR
# ====================================================================
if __name__ == '__main__':
    app.run(debug=True, port=8000)