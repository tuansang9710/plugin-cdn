// pluginB.js - clock demo
export default function (React, hostApi) {
    const { useState, useEffect } = React;
    return function PluginB() {
        const [time, setTime] = useState(new Date().toLocaleTimeString());
        useEffect(() => {
            const id = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
            return () => clearInterval(id);
        }, []);
        return React.createElement('div', { style: { border: '1px dashed #999', padding: 10 } },
            React.createElement('h4', null, 'Plugin B - Clock'),
            React.createElement('p', null, `Time: ${time}`),
            React.createElement('button', { onClick: () => hostApi && hostApi.showToast && hostApi.showToast('Ping from Plugin B') }, 'Ping host')
        );
    };
}
