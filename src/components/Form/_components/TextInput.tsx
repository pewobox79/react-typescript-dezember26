
type TextInputProps = {
    name: string
    value: string
    action: (event: {target: {value: string, name: string}}) => void
}


const TextInput = ({ name, value, action }: TextInputProps) => {
console.log("input rendered", name)
    return <input
        type="text"
        name={name}
        value={value}
        onChange={action}
    />
}

export default TextInput