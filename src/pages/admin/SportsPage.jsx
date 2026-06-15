import { useEffect, useState } from "react";
import { Button, Form, Modal, Table, Badge } from "react-bootstrap";
import Swal from "sweetalert2";

import {
  getSports,
  createSport,
  updateSport,
  deleteSport,
  updateSportStatus
} from "../../services/sportService";

function SportsPage() {
  const [sports, setSports] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    objective: "",
    duration: "",
    status: true
  });

  async function loadSports() {
    const result = await getSports();

    if (result.ok) {
      setSports(result.data);
    }
  }

  useEffect(() => {
    loadSports();
  }, []);

  function formatDate(date) {
    if (!date) return "Sin fecha";

    return new Date(date).toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }

  function openCreateModal() {
    setEditId(null);
    setError("");
    setForm({
      name: "",
      objective: "",
      duration: "",
      status: true
    });
    setShowModal(true);
  }

  function openEditModal(sport) {
    setEditId(sport.id);
    setError("");
    setForm({
      name: sport.name,
      objective: sport.objective,
      duration: sport.duration,
      status: sport.status
    });
    setShowModal(true);
  }

  function validateForm() {
    if (!form.name.trim()) {
      setError("Nombre obligatorio.");
      return false;
    }

    if (!form.objective.trim()) {
      setError("Objetivo obligatorio.");
      return false;
    }

    if (!form.duration || Number(form.duration) <= 0) {
      setError("Duración obligatoria.");
      return false;
    }

    return true;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const data = {
      name: form.name,
      objective: form.objective,
      duration: Number(form.duration),
      status: form.status
    };

    const result = editId
      ? await updateSport(editId, data)
      : await createSport(data);

    if (!result.ok) {
      setError(result.message || "No se pudo guardar.");
      return;
    }

    setShowModal(false);
    await loadSports();

    Swal.fire({
      icon: "success",
      title: editId ? "Deporte actualizado" : "Deporte creado",
      timer: 1500,
      showConfirmButton: false
    });
  }

  async function handleDelete(id) {
    const confirmacion = await Swal.fire({
      title: "¿Está seguro de eliminar este deporte?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    });

    if (!confirmacion.isConfirmed) return;

    const result = await deleteSport(id);

    if (!result.ok) {
      Swal.fire("Error", result.message || "No se pudo eliminar.", "error");
      return;
    }

    await loadSports();

    Swal.fire({
      icon: "success",
      title: "Deporte eliminado",
      timer: 1500,
      showConfirmButton: false
    });
  }

  async function handleStatusChange(sport) {
    const nuevoEstado = !sport.status;

    const result = await updateSportStatus(sport.id, nuevoEstado);

    if (!result.ok) {
      Swal.fire("Error", result.message || "No se pudo cambiar el estado.", "error");
      return;
    }

    setSports((prev) =>
      prev.map((item) =>
        item.id === sport.id
          ? { ...item, status: nuevoEstado }
          : item
      )
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h1>Gestión de Deportes</h1>
          <p>Administra los deportes ofrecidos por SportClub.</p>
        </div>

        <div>
          <Button variant="secondary" className="me-2" onClick={loadSports}>
            Refrescar
          </Button>

          <Button variant="primary" onClick={openCreateModal}>
            Nuevo Deporte
          </Button>
        </div>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Objetivo</th>
            <th>Duración</th>
            <th>Estado</th>
            <th>Fecha de creación</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {sports.map((sport) => (
            <tr key={sport.id}>
              <td>{sport.name}</td>
              <td>{sport.objective}</td>
              <td>{sport.duration} min</td>
              <td>
                <Form.Check
                  type="switch"
                  checked={sport.status}
                  onChange={() => handleStatusChange(sport)}
                  label={
                    sport.status
                      ? <Badge bg="success">Activo</Badge>
                      : <Badge bg="secondary">Inactivo</Badge>
                  }
                />
              </td>
              <td>{formatDate(sport.created_at)}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => openEditModal(sport)}
                >
                  Editar
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(sport.id)}
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {editId ? "Editar Deporte" : "Nuevo Deporte"}
          </Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <p className="text-danger">{error}</p>}

            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Objetivo</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={form.objective}
                onChange={(e) =>
                  setForm({ ...form, objective: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Duración en minutos</Form.Label>
              <Form.Control
                type="number"
                value={form.duration}
                onChange={(e) =>
                  setForm({ ...form, duration: e.target.value })
                }
              />
            </Form.Group>

            <Form.Check
              type="switch"
              label={form.status ? "Activo" : "Inactivo"}
              checked={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.checked })
              }
            />
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancelar
            </Button>

            <Button variant="primary" type="submit">
              Guardar
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}

export default SportsPage;
