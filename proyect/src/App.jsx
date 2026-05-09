import { useState } from "react";
import "./App.css";

function App(){
  const [pacientes, setPacientes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [especialidad, setEspecialidad] = useState("");
  const [modoEdicion, setModoEdicion] = useState(false);
  const [idPacienteEditado, setIdPacienteEditado] = useState(null);

  const guardarPaciente = () => {
    if (nombre.trim() === "" || edad.trim() === "" || especialidad.trim() === "") {
      alert("Por favor, complete todos los campos");
      return;
    }
    const nuevoPaciente = {
      id: Date.now(),
      nombre: nombre,
      edad: edad,
      especialidad: especialidad,
    };
    setPacientes([...pacientes, nuevoPaciente]);
    limpiarCampos();
  };

  const limpiarCampos = () => {
    setNombre("");
    setEdad("");
    setEspecialidad("");
  };

  const cancelarEdicion = () => {
    setModoEdicion(false);
    setIdPacienteEditado(null);
    limpiarCampos();
  };

  const editarPaciente = (id) => {
    const paciente = pacientes.find((paciente) => paciente.id === id);
    if (!paciente) return;
    setNombre(paciente.nombre);
    setEdad(paciente.edad);
    setEspecialidad(paciente.especialidad);
    setModoEdicion(true);
    setIdPacienteEditado(id);
  };

  const eliminarPaciente = (id) => {
    setPacientes(pacientes.filter((paciente) => paciente.id !== id));
    if (id === idPacienteEditado) {
      cancelarEdicion();
    }
  };

  const actualizarPaciente = () => {
    if (nombre.trim() === "" || edad.trim() === "" || especialidad.trim() === "") {
      alert("Por favor, complete todos los campos");
      return;
    }
    const pacientesActualizados = pacientes.map((paciente) =>
      paciente.id === idPacienteEditado
        ? {
            ...paciente,
            nombre,
            edad,
            especialidad,
          }
        : paciente
    );
    setPacientes(pacientesActualizados);
    cancelarEdicion();
  };

  return(
    <div className="contenedor">
      <header className="header">
        <div className="logo-empresa">
          <span>🏥</span>
        </div>
        <h1>Sistemas de Pacientes</h1>
        <p>Gestion Integral de Pacientes - Clinica Empresarial</p>
      </header>
      <div className="formulario">
        <h2>{modoEdicion ? "Editar Paciente" : "Registrar Nuevo Paciente"}</h2>
        <div className="input-grupo">
          <input type="text" placeholder="Nombre completo del paciente" value={nombre} onChange={(e) => setNombre(e.target.value)}/>
          <input type="text" placeholder="Edad" value={edad} onChange={(e) => setEdad(e.target.value)}/>
          <input type="text" placeholder="Especialidad medica" value={especialidad} onChange={(e) => setEspecialidad(e.target.value)}/>
        </div>
        {modoEdicion ? (
          <div className="grupo-botones">
            <button onClick={actualizarPaciente}>Actualizar Paciente</button>
            <button onClick={cancelarEdicion} className="botton-cancelar">Cancelar</button>
          </div>
        ) : (
          <button onClick={guardarPaciente}>Registrar Paciente</button>
        )}
      </div>
      <div className="lista">
        <h2>Listado de Pacientes</h2>

        {pacientes.length===0?(
          <div className="empty-state">
            <p>No hay pacientes registrados en el sistema</p>
          </div>
        ):(
          <ul>
            {pacientes.map((paciente) => (
              <li key={paciente.id}>
                <div className="paciente-info">
                  <p><strong>Nombre:</strong> {paciente.nombre}</p>
                  <p><strong>Edad:</strong> {paciente.edad} años</p>
                  <p><strong>Especialidad:</strong> {paciente.especialidad}</p>
                </div>
                <div className="grupo-botones">
                  <button onClick={() => editarPaciente(paciente.id)}>Editar</button>
                  <button onClick={() => eliminarPaciente(paciente.id)}>Eliminar</button>
                </div>
                
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
export default App;