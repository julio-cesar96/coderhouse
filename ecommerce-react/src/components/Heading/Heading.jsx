export const Heading = (
    { level, children, className = '', ...props }
) => {
    const Tag = `h${level}`;
    return (
        <Tag className={`heading ${className}`} {...props}>
            {children}
        </Tag>
    );
}