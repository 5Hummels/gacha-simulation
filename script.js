document.getElementById('gacha-button').addEventListener('click', function() {
    const PULLS = 100; // 実行回数
    const LEGENDARY_RATE = 0.01; // レジェンダリーの確率 (1%)
    
    // HTML要素の参照
    const animationContainer = document.getElementById('animation-container');
    const legendaryCountElement = document.getElementById('legendary-count');
    const commonCountElement = document.getElementById('common-count');
    
    // ガチャ開始時、アニメーションエリアをリセットし、個数を「0」にリセット
    animationContainer.innerHTML = '';
    legendaryCountElement.textContent = '0';
    commonCountElement.textContent = '0';

    // 実際の排出結果の合計を保持する変数 (カウントアップ用)
    let currentLegendaryCount = 0;
    let currentCommonCount = 0;

    // 抽選結果を格納する配列
    const pullResults = []; 
    
    // 1. 100連ガチャを先に実行し、結果を配列に格納
    for (let i = 0; i < PULLS; i++) {
        const rand = Math.random();
        
        if (rand < LEGENDARY_RATE) { 
            pullResults.push('legendary');
        } else {
            pullResults.push('common');
        }
    }

    // 2. 宝箱を100個表示するHTMLを生成
    for (let i = 0; i < PULLS; i++) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'gacha-item';
        itemDiv.id = `item-${i}`; 
        
        // 宝箱のプレースホルダー (画像クラスを使用)
        // 初期状態では opacity: 1 なので表示される
        itemDiv.innerHTML = `<div class="item-image chest-box"></div>`;
        animationContainer.appendChild(itemDiv);
    }
    
    // 3. アニメーションを順次実行し、同時に個数をカウントアップ
    pullResults.forEach((result, index) => {
        setTimeout(() => {
            const itemElement = document.getElementById(`item-${index}`);
            if (itemElement) {
                let iconClass = ''; 
                
                if (result === 'legendary') {
                    iconClass = 'legendary-icon';
                    currentLegendaryCount++;
                    legendaryCountElement.textContent = currentLegendaryCount;
                    
                } else {
                    iconClass = 'common-icon';
                    currentCommonCount++;
                    commonCountElement.textContent = currentCommonCount;
                }
                
                // アイコンを生成し、適切なクラスを付与
                const itemIconDiv = document.createElement('div');
                // クラスを 'item-image' と 'iconClass' と 'show' に設定
                itemIconDiv.className = `item-image ${iconClass} show`; 

                // 宝箱をアイテムアイコンに置き換える（上書きする）
                itemElement.innerHTML = ''; 
                itemElement.appendChild(itemIconDiv);
            }
        }, index * 50); // 50ミリ秒ごとに次のアイテムを表示
    });
});