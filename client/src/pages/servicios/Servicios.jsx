import "./Servicios.css"
import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { getEspecialidadesMedico } from "../../mockdata/servicios/especialidadesMedicoMock"
import { getPracticas } from "../../mockdata/servicios/practicasMock"
import { getEspecialidades } from "../../mockdata/servicios/especialidadesMock"
import ServiciosItem from "../../components/servicios-item/ServiciosItem"
import IconButton from "@mui/material/IconButton"
import AddIcon from "@mui/icons-material/Add"

const Servicios = () => {
   const navigate = useNavigate()
   const [especialidadesMedico, setEspecialidadesMedico] = useState([])
   const [practicas, setPracticas] = useState([])
   const [especialidades, setEspecialidades] = useState([])

   useEffect(() => {
      getEspecialidadesMedico().then((data) => setEspecialidadesMedico(data))
   }, [])

   useEffect(() => {
      getPracticas().then((data) => setPracticas(data))
   }, [])

   useEffect(() => {
      getEspecialidades().then((data) => setEspecialidades(data))
   }, [])

   return (
      <main className="servicios-container" aria-label="Servicios del médico">
         <header className="servicios-header">
            <div>
               <h1 className="servicios-title">Mis servicios</h1>
               <p className="servicios-subtitle">
                  Gestioná las especialidades y prácticas que ofrecés.
               </p>
            </div>
            <IconButton
               aria-label="Agregar especialidad"
               onClick={() => navigate("/servicios/modificar")}
            >
               <AddIcon />
            </IconButton>
         </header>

         {especialidadesMedico.map((especialidad) => {
            const espSist = especialidades.find((e) => especialidad.id === e.id)
            if (!espSist) return null
            const practicasMedico = practicas.filter((p) =>
               espSist.practicas.some((esp) => esp.id === p.id)
            )
            return (
               <ServiciosItem
                  key={especialidad.id}
                  especialidad={especialidad}
                  practicas={practicasMedico}
               />
            )
         })}
      </main>
   )
}

export default Servicios