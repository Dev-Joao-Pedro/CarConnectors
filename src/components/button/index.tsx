import { faArrowRightToBracket } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

interface ButtonProps {
  Text: string
  onClick: () => void
  Type: 'button'
}

export function Button({Text, onClick, Type}: ButtonProps) {
  return (
    <div>
      <FontAwesomeIcon icon={faArrowRightToBracket} className="text-danger"/>
      <button className="btn text-danger" type={Type} onClick={onClick}>
        {Text}
      </button>
    </div>
  )
}
