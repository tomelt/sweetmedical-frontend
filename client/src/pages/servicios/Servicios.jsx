import "./Servicios.css"
import { useNavigate } from "react-router-dom"
import ServiciosItem from "../../components/servicios-item/ServiciosItem"
import IconButton from "@mui/material/IconButton"
import AddIcon from "@mui/icons-material/Add"
import Skeleton from "../../components/disponibilidad-skeleton/Skeleton"
import { useServicios } from "../../context/ServiciosContext"
import EstadoMensaje from "../../components/estadoMensaje/EstadoMensaje"

const Servicios = () => {

   const { especialidadesMedico, practicasMedico, loading, errorEspecialidades, errorPracticas } = useServicios()
   const navigate = useNavigate()
   const error = errorEspecialidades || errorPracticas

   return (
      <main className="servicios-container" aria-label="Servicios del médico">
         <header className="servicios-header">
            <div>
               <h1 className="servicios-title">Mis servicios</h1>
               <p className="servicios-subtitle">
                  Gestioná las especialidades y prácticas que ofrecés.
               </p>
            </div>
            {!error && !loading && (
               <IconButton
                  aria-label="Agregar especialidad"
                  onClick={() => navigate("/medico/servicios/nuevaEspecialidad")}
                  sx={{ color: '#111827' }}
               >
                  <AddIcon aria-hidden="true"/>
               </IconButton>
            )}
         </header>

         {
            loading
               ?
               (<Skeleton />)
               : error ?
                  <EstadoMensaje tipo="error" mensaje="No pudimos cargar tus servicios. Intentá más tarde." />
                  : especialidadesMedico.length === 0 ?
                     <EstadoMensaje tipo="vacio" mensaje="Todavía no tenés especialidades cargadas." />
                     :
                     (especialidadesMedico.map((espMedico) => {
                        const practicas = practicasMedico.filter((p) =>
                           p.especialidad === espMedico.especialidad._id
                        )
                        return (
                           <ServiciosItem
                              key={espMedico._id}
                              especialidad={espMedico.especialidad}
                              practicas={practicas}
                           />
                        )
                     })
                     )
         }
      </main>
   )
}

export default Servicios