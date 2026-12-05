import { useAuthStore } from "../../../../stores/authStore";
import { ETIQUETA_ROL } from "../../../../shared/constants/roles";
import TarjetaIdentidad from "../components/TarjetaIdentidad";
import SeccionPerfil from "../components/SeccionPerfil";
import FormCambiarPassword from "../components/FormCambiarPassword";
import SesionesCard from "../components/SesionesCard";
import "../components/Perfil.css";

export default function PerfilPage() {
  const nombre = useAuthStore((s) => s.user?.nombre);
  const usuario = useAuthStore((s) => s.user?.usuario);
  const role = useAuthStore((s) => s.role);
  const empresaNombre = useAuthStore((s) => s.empresaNombre);
  const correo = useAuthStore((s) => s.user?.email);

  return (
    <div className="page-content-perfil">
      <div className="perfil-hoja">
        <TarjetaIdentidad
          nombre={nombre}
          usuario={usuario}
          rol={ETIQUETA_ROL[role]}
          empresa={empresaNombre}
          correo={correo}
        />

        <SeccionPerfil
          titulo="Contraseña"
          descripcion="Elige una contraseña que no uses en otros sitios"
        >
          <FormCambiarPassword usuario={usuario} />
        </SeccionPerfil>

        <SeccionPerfil
          titulo="Sesiones"
          descripcion="Controla dónde está abierta tu cuenta"
        >
          <SesionesCard />
        </SeccionPerfil>
      </div>
    </div>
  );
}
