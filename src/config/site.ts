export const site: {
    readonly defaultImage?: string;
    readonly description: string;
    readonly handle: string;
    readonly location: string;
    readonly name: string;
} = {
    description:
        "Personal website and blog of Yaroslav — Full-Stack Developer working with TypeScript, React, Next.js, Node.js, and Python.",
    handle: "yanklio",
    location: "Poznan, PL",
    name: "yankli0",
};

export const navigationItems = [
    { href: "/", label: "Home" },
    { href: "/blog", label: "Notes" },
] as const;

export function isNavigationItemActive(pathname: string, href: string) {
    return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export const socialLinks = [
    { href: "https://github.com/yankli0", label: "GitHub" },
    { href: "https://www.linkedin.com/in/yaroslav-u/", label: "LinkedIn" },
] as const;

export const toolboxGroups = [
    {
        label: "Frontend",
        tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Angular"],
    },
    {
        label: "Backend",
        tools: ["Node.js", "Express", "NestJS", "Python", "SQL", "PostgreSQL", "MongoDB"],
    },
    {
        label: "Infrastructure",
        tools: ["Docker", "CI/CD", "AWS"],
    },
    {
        label: "Tools",
        tools: ["Linux", "Git", "Vim", "OpenCode", "Claude Code"],
    },
] as const;
