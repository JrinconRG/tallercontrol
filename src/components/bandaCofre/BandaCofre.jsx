import { colorTextoSobre } from "../../utils/colorContraste";
import "./BandaCofre.css";

export default function BandaCofre({
  colorHex,
  className = "",
  children,
  ...resto
}) {
  const textoSobre = colorTextoSobre(colorHex);
  const estilo = textoSobre
    ? { "--cofre-color": colorHex, "--cofre-texto": textoSobre }
    : undefined;

  return (
    <div
      className={`cofre-banda ${textoSobre ? "cofre-banda--color" : ""} ${className}`.trim()}
      style={estilo}
      {...resto}
    >
      {children}
    </div>
  );
}
