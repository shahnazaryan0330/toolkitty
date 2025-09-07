import Link from "next/link"

function LinkComponent(props) {
    const { url, label, icon } = props.props

    return (
        <Link className='nav-link' href={url}>
            {icon}
            {label}
        </Link>
    )
}

export default LinkComponent