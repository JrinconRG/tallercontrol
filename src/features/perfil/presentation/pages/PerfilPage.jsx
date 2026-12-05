import { useAuthStore } from "../../../../stores/authStore";
import Card from "../../../../components/card/Card";
import { ETIQUETA_ROL } from "../../../../shared/constants/roles";
import TarjetaIdentidad from "../components/TarjetaIdentidad";
import FormCambiarPassword from "../components/FormCambiarPassword";
import SesionesCard from "../components/SesionesCard";
import "../components/Perfil.css";

export default function PerfilPage() {
  const nombre = useAuthStore((s) => s.user?.nombre);
  const usuario = useAuthStore((s) => s.user?.usuario);
  const role = useAuthStore((s) => s.role);
  const empresaNombre = useAuthStore((s) => s.empresaNombre);

  return (
    <div className="page-content-perfil">
      <div className="header-page">
        <h1 className="page-tittle">Perfil</h1>
        <p className="page-mini-info">Administra tu cuenta</p>
      </div>

      <div className="perfil-contenido">
        <Card
          title="Mi cuenta"
          description="Datos con los que ingresas a la aplicación"
        >
          <TarjetaIdentidad
            nombre={nombre}
            usuario={usuario}
            rol={ETIQUETA_ROL[role]}
            empresa={empresaNombre}
          />
        </Card>

        <Card
          title="Contraseña"
          description="Mínimo 8 caracteres, con letras y números"
        >
          <FormCambiarPassword usuario={usuario} />
        </Card>

        <Card
          title="Sesiones"
          description="Controla dónde está abierta tu cuenta"
        >
          <SesionesCard />
        </Card>
      </div>
    </div>
  );
}
