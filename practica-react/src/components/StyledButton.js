import styled from "styled-components";

/**
 * StyledButton: Ejemplo de Styled Components.
 * Permite definir el CSS directamente dentro del archivo JS usando plantillas de cadena (backticks).
 */
const EstiloBoton = styled.button`
  background-color: green;
  color: white;
  padding: 10px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  font-weight: bold;

  /* Efecto hover integrado en el componente */
  &:hover {
    background-color: darkgreen;
  }
`;

function StyledButton({ text }) {
  return (
    /* Renderizamos el componente estilizado */
    <EstiloBoton>{text || "PÚLSAME"}</EstiloBoton>
  );
}

export default StyledButton;
