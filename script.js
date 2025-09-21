document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const resultDiv = document.getElementById('result');

    // 占いの結果を生成し表示する関数
    function generateReading() {
        resultDiv.innerHTML = ''; // 既存の結果をクリア

        for (let i = 0; i < 18; i++) {
            const lineElement = document.createElement('div');
            lineElement.classList.add('line');

            // 0か1をランダムに生成（0:陰, 1:陽）
            const random = Math.floor(Math.random() * 2);

            if (random === 0) {
                // 陰（短い棒線が2本）
                lineElement.textContent = '─ ─'; // 全角スペースで区切る
                lineElement.classList.add('yin');
            } else {
                // 陽（長い棒線1本）
                lineElement.textContent = '────'; // ─を4つで長く見せる
                lineElement.classList.add('yang');
            }
            resultDiv.appendChild(lineElement);
        }
    }

    // ボタンがクリックされたときに占い結果を生成
    generateBtn.addEventListener('click', generateReading);

    // ページロード時にも一度表示する（任意）
    generateReading();
});