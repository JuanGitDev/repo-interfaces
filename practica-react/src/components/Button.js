import styled from 'styled-components';

const EstiloBoton = styled.button`
  background-color: ${props => props.secondary ? '#6c757d' : 'green'};
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  /* Ejercicio adicional 3a: Transición suavizada */
  transition: background-color 0.3s ease, transform 0.2s ease;
  margin: 5px;

  &:hover {
    background-color: ${props => props.secondary ? '#5a6268' : '#218838'};
    transform: scale(1.05);
  }
`;

function Button({ text, onClick, secondary }) {
  return (
    <EstiloBoton onClick={onClick} secondary={secondary}>
      {text}
    </EstiloBoton>
  );
}

export default Button;
