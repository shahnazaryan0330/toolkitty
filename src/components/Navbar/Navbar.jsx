import {
    LayoutGrid, Shapes, Globe, BookOpen, Beaker, Wrench, ShieldCheck
} from "lucide-react";
import LinkComponent from "@/components/NavLink/NavLink";

function Navbar() {
    const navLinks = [
        {
            classname: 'nav-link',
            url: '/',
            label: 'All',
            icon: <LayoutGrid stroke="var(--second-text)" size={24} />
        },
        {
            classname: 'nav-link',
            url: '/browsers',
            label: 'Browsers',
            icon: <Globe stroke="var(--second-text)" size={24} />
        },
        {
            classname: 'nav-link',
            url: '/icons',
            label: 'Icons',
            icon: <Shapes stroke="var(--second-text)" size={24} />
        },
        {
            classname: 'nav-link',
            url: '/documentations',
            label: 'Documentations',
            icon: <BookOpen stroke="var(--second-text)" size={24} />
        },
        {
            classname: 'nav-link',
            url: '/practics',
            label: 'Practics',
            icon: <Beaker stroke="var(--second-text)" size={24} />
        },
        {
            classname: 'nav-link',
            url: '/utility',
            label: 'Utility',
            icon: <Wrench stroke="var(--second-text)" size={24} />
        },
        {
            classname: 'nav-link',
            url: '/virusscan',
            label: 'Virus scan',
            icon: <ShieldCheck stroke="var(--second-text)" size={24} />
        },
    ]

    return (
        <nav className='navbar'>
            {navLinks.map((props, index) => {
                return <LinkComponent props={props} key={index} />
            })}
        </nav>
    )
}

export default Navbar