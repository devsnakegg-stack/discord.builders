import { CodeBlock, dracula } from 'react-code-blocks';
import Styles from './App.module.css';
import Select, { Props } from 'react-select';
import { select_styles } from './Select';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import { libs } from '../libs.config';
import { ClientFunction, IncludeCallback } from 'ejs';
import { actions, RootState } from './state';
import { OnChangeValue } from 'react-select/dist/declarations/src/types';
import { Component } from 'components-sdk';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';

const codegenModules: {
    [name: string]: { default: ClientFunction };
} = import.meta.glob('./codegen/**/*.ejs', { eager: true });

const libComponents: {[name: string]: ClientFunction} = {};

for (const key of Object.keys(codegenModules)) {
    const match = key.match(/^\.\/codegen\/([^/]+)\/main(?:\.[^/]*)?\.ejs$/);
    if (match) {
        const group = match[1];
        libComponents[group] = codegenModules[key].default;
    }
}

const importCallback: IncludeCallback = (name, data) => {
    const mainDart = codegenModules['./codegen' + name]?.default;
    if (typeof mainDart === "undefined") throw Error(`Component ${name} doesn't exist.`)
    return mainDart(data, undefined, importCallback);
};

type selectOption = {
    label: string;
    value: string;
}

export function Codegen({state, page, setPage} : {
    state: Component[],
    page: string,
    setPage: (page: string) => void
}) {
    const dispatch = useDispatch();
    const [pastedJSON, setPastedJSON] = useState('');

    // In this scope of code null === JSON, this may change in the future
    const libSelected = page === '200.home' ? 'json' : page;
    const {t} = useTranslation("website");
    const setLibSelected = (lib: string) => setPage(lib === 'json' ? '200.home' : lib);

    const importJSON = () => {
        try {
            const parsed = JSON.parse(pastedJSON);
            dispatch(actions.setData(parsed));
            setPastedJSON('');
        } catch (e) {
            alert('Invalid JSON');
        }
    };

    const selectOptions: selectOption[] = [
        {
            label: 'JSON',
            value: 'json',
        },
        ...Object.keys(libComponents).map((comp) => ({
            label: libs[comp]?.name || comp,
            value: comp,
        })),
    ];

    let data;
    let language = 'json';

    if (Object.keys(libComponents).includes(libSelected)) {
        const renderer = libComponents[libSelected];
        data = renderer({components: state}, undefined, importCallback);
        language = libs[libSelected]?.language || 'json';
    } else {
        data = JSON.stringify(state, undefined, 4)
    }

    return (
        <>
            <p style={{marginBottom: '0.5rem', marginTop: '8rem'}}>{t('codegen.title')}</p>
            <Select
                styles={select_styles}
                options={selectOptions}
                isMulti={false}
                value={selectOptions.find((opt) => opt.value === libSelected)}
                onChange={((newValue: OnChangeValue<selectOption, false>) => {
                    if (newValue) setLibSelected(newValue.value);
                }) as Props['onChange']}
            />

            <div className={Styles.data}>
                <CodeBlock text={data} language={language} showLineNumbers={false} theme={dracula} />
            </div>

            <p style={{marginBottom: '0.5rem', marginTop: '2rem'}}>{t('codegen.import', {defaultValue: 'Import JSON'})}</p>
            <textarea
                className={Styles.input}
                style={{minHeight: '100px', fontFamily: 'monospace'}}
                placeholder={t('codegen.import_placeholder', {defaultValue: 'Paste JSON here...'})}
                value={pastedJSON}
                onChange={(e) => setPastedJSON(e.target.value)}
            />
            <button
                className={Styles.button}
                style={{marginTop: '1rem', width: '100%'}}
                onClick={importJSON}
                disabled={!pastedJSON.trim()}
            >
                {t('codegen.import_button', {defaultValue: 'Import and Test'})}
            </button>
        </>
    );
}
