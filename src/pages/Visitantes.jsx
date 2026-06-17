import { useEffect, useState} from "react";
import { supabase } from "../supabase/supabaseVisitante";


function Personas() {
    const [visitantes, setVisitantes] = useState([]);

    useEffect(() => {
      const cargarVisitantes = async () => {
        const { data, error} = await supabase
        .from("visitantes")
        .select("*");
        setVisitantes(data);
      };
      cargarVisitantes();
    }, []);

    const eliminar = async (id) => {
      await supabase
      .from("visitantes")
      .delete()
      .eq("id", id);
      setVisitantes(visitantes.filter((v) => v.id !== id));
    };
      
    
  
    return (
      <>
        <h2>Listado de visitantes</h2>
  
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Cedula</th>
               <th>Correo</th>
                <th>Motivo de visita</th>
                 <th>Fecha de visita</th>

            </tr>
          </thead>
  
          <tbody>
            {visitantes.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{v.nombre}</td>
                <td>{v.cedula}</td>
                <td>{v.correo}</td>
                <td>{v.motivo_visita}</td>
                <td>{v.fecha_visita}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }
  
  export default Personas;