import { Link } from "react-router-dom";

function AdminDashboard() {
  return (
    <div className="container mt-4">

      <h1>Dashboard Administrador</h1>

      <p>
        Gestión de usuarios, deportes, entrenadores y clases.
      </p>

      <div className="row mt-4">

        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body">

              <h5>Usuarios</h5>

              <p>
                Administrar usuarios del sistema.
              </p>

              <Link
                to="/admin/users"
                className="btn btn-primary"
              >
                Gestionar
              </Link>

            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body">

              <h5>Deportes</h5>

              <p>
                Administrar deportes disponibles.
              </p>

              <Link
                to="/admin/sports"
                className="btn btn-success"
              >
                Gestionar Deportes
              </Link>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;