import { useState, useEffect } from "react"
import './Servicios.css'
import { getEspecialidadesMedico } from "../../mockdata/servicios/especialidadesMedicoMock"
import { getPracticas } from "../../mockdata/servicios/practicasMock"
import { getEspecialidades } from "../../mockdata/servicios/especialidadesMock"
import ServiciosItem from "../../components/servicios-item/EspecialidadItem.css/ServiciosItem"
import IconButton from '@mui/material/IconButton'
import EditIcon from '@mui/icons-material/Edit'
import { Navigate, useNavigate } from "react-router-dom"
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';

const Servicios = () => {
   const navigate = useNavigate();
   const [especialidadesMedico, setEspecialidadesMedico] = useState([])
   const [practicas, setPracticas] = useState([])
   const [especialidades, setEspecialidades] = useState([])

   useEffect(() => {
      getEspecialidadesMedico().then((data) => {
         setEspecialidadesMedico(data);
      })
   }, [])

   useEffect(() => {
      getPracticas().then((data) => {
         setPracticas(data);
      })
   }, [])

   useEffect(() => {
      getEspecialidades().then((data) => {
         setEspecialidades(data);
      })
   }, [])

   return (
      <div className="servicios-container"  role="main" aria-label="servicios del médico">

         {especialidadesMedico.map((especialidad) => {
            const espSist = especialidades.find((e) => especialidad.id === e.id);
            const practicasMedico = practicas.filter((p) => espSist.practicas.some((esp) => esp.id === p.id));
            return <ServiciosItem especialidad={especialidad} practicas={practicasMedico} />
         })}

         <div className="servicios-button" role="group" aria-label="acciones de servicios">
             <IconButton  aria-label="agregar servicio" onClick={() => navigate(`/servicios/modificar`)}>
               <AddIcon className="servicios-edit-icon" />
            </IconButton>
            <IconButton aria-label="modificar servicios" onClick={() => navigate(`/servicios/modificar`)}>
               <EditIcon className="servicios-edit-icon" />
            </IconButton>
         </div>

      </div>
   )
}

export default Servicios;