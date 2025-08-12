// pluginA.js - đơn giản, không dùng JSX (dùng React.createElement)
export default function (React, hostApi) {
    const { useState } = React;
    return function PluginA() {
        const [count, setCount] = useState(0);
        return React.createElement('div', { style: { border: '1px solid #ccc', padding: 10 } },
            React.createElement('h4', null, 'Plugin A - Counter'),
            React.createElement('p', null, `Count: ${count}`),
            React.createElement('button', { onClick: () => setCount(count + 1) }, 'Increase'),
            React.createElement('button', { onClick: () => hostApi && hostApi.showToast && hostApi.showToast('Hello from Plugin A'), style: { marginLeft: 8 } }, 'Ping host')
        );
    };
}
