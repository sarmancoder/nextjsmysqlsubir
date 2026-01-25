'use client';
import { useFormikContext } from 'formik';

export function InputField({ name, ...rest }) {
    const { values, setFieldValue } = useFormikContext();

    return (
        <input
            {...rest}
            className={'w-full border-black border px-2 outline-0 rounded-lg ' + rest.className}
            value={values[name]}
            onChange={(e) => setFieldValue(name, e.target.value)} />
    );
}
