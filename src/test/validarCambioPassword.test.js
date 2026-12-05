import { describe, expect, it } from "vitest";
import {
  obtenerRequisitosPassword,
  validarCambioPassword,
} from "../features/perfil/application/validarCambioPassword";

describe("validarCambioPassword", () => {
  it("reporta los campos obligatorios cuando están vacíos", () => {
    expect(validarCambioPassword()).toEqual({
      esValido: false,
      errores: {
        actual: "Escribe tu contraseña actual.",
        nueva: "Escribe una contraseña nueva.",
        confirmar: "Confirma tu contraseña nueva.",
      },
    });
  });

  it("requiere las cinco reglas para la contraseña nueva", () => {
    const resultado = validarCambioPassword({ actual: "vieja", nueva: "abc", confirmar: "abc" });

    expect(resultado.esValido).toBe(false);
    expect(resultado.errores.nueva).toEqual([
      "Mínimo 8 caracteres.",
      "Una letra mayúscula.",
      "Un número.",
      "Un carácter especial.",
    ]);
  });

  it("marca cada requisito que cumple para mostrarlo en la interfaz", () => {
    expect(obtenerRequisitosPassword("Abcdefg1!").every(({ cumple }) => cumple)).toBe(true);
    expect(obtenerRequisitosPassword("abc").map(({ cumple }) => cumple)).toEqual([
      false, false, true, false, false,
    ]);
  });

  it("rechaza una confirmación diferente", () => {
    const resultado = validarCambioPassword({
      actual: "vieja",
      nueva: "Abcdefg1!",
      confirmar: "Abcdefg2!",
    });

    expect(resultado.esValido).toBe(false);
    expect(resultado.errores.confirmar).toBe("Las contraseñas nuevas no coinciden.");
  });

  it("acepta un cambio con todos los campos válidos", () => {
    expect(
      validarCambioPassword({ actual: "vieja", nueva: "Abcdefg1!", confirmar: "Abcdefg1!" }),
    ).toEqual({ esValido: true, errores: {} });
  });
});
