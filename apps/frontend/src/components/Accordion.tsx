import React, { useState } from 'react';

interface AccordionProps<T> {
    title: string;
    items: T[];
    renderItem: (item: T) => React.ReactNode;
    onSelect?: (item: T) => void;
}

function Accordion<T>({ title, items, renderItem, onSelect }: AccordionProps<T>) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleAccordion = (): void => setIsOpen(!isOpen);

    return (
        <div
            style={{
                marginBottom: '20px',
                border: '1px solid #ccc',
                fontFamily: 'Arial, sans-serif',
                textAlign: 'left',
            }}
        >
            <div
                onClick={toggleAccordion}
                style={{
                    padding: '10px',
                    backgroundColor: '#f7f7f7',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <span>{title}</span>
                <span>{isOpen ? '▲' : '▼'}</span>
            </div>

            {isOpen && (
                <div style={{ borderTop: '1px solid #ccc' }}>
                    {items.map((item: T, index: number) => (
                        <div
                            key={index}
                            onClick={(): void | undefined => onSelect && onSelect(item)}
                            style={{
                                padding: '10px',
                                borderBottom: '1px solid #eee',
                                cursor: 'pointer',
                            }}
                        >
                            {renderItem(item)}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Accordion;
