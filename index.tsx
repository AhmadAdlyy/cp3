import { ReactNode } from "react";
type Prop = {
    children: ReactNode;
    warna: string;
    ukuran: string;
};

export const Judul = ({ children, warna, ukuran }: Prop) => {
    return (
        <div>
        <h1 className={`text-${ukuran}3xl text-center
            font-bold text-${warna} my-10`}>
            {children}
        </h1>
        
        </div>
    );
};
export const SubJudul = ({ children, warna, ukuran }: Prop) => {
    return (
        <div>
        <h1 className={`text-${ukuran}3xl text-center
            font-bold text-${warna} my-10`}>
            {children}
        </h1>
        
        </div>
    );
};