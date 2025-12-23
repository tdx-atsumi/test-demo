/**
 * ZeroCode.js - 共通JavaScript
 * サンプルデータとセッションストレージ管理
 */

// セッションストレージのキー
const STORAGE_KEYS = {
  PAGE: 'zcode-page',
  PARTS_COMMON: 'zcode-parts-common',
  PARTS_INDIVIDUAL: 'zcode-parts-individual',
  IMAGES_COMMON: 'zcode-images-common',
  IMAGES_INDIVIDUAL: 'zcode-images-individual'
};

// サンプルデータ（index.htmlから抽出）
const SAMPLE_DATA = {
  page: [
    {
      id: 'kv-1',
      part_id: 'zcode-part-layout-kv',
      hero_image: 'img-sample-1',
      hero_image_alt: '店舗キービジュアル'
    },
    {
      id: 'section-message-1',
      part_id: 'zcode-part-layout-section',
      title: 'メッセージ',
      subtitle: 'Message',
      show_subtitle: true,
      slots: {
        contents: [
          {
            id: 'message-1',
            part_id: 'zcode-part-message',
            text: '<p>私たちは、地域に根ざしたサービスで、お客様の体験をより良くします。</p><p>店舗ごとの強みや最新情報を、わかりやすく発信します。</p>'
          }
        ]
      }
    },
    {
      id: 'section-features-1',
      part_id: 'zcode-part-layout-section',
      title: 'サービスの特徴',
      subtitle: 'Features',
      show_subtitle: true,
      slots: {
        contents: [
          {
            id: 'numbered-1',
            part_id: 'zcode-part-numbered',
            slots: {
              items: [
                {
                  id: 'feature-1',
                  part_id: 'zcode-part-numbered-item',
                  title: '品揃えが豊富',
                  text: '<p>定番から最新トレンドまで、幅広いラインナップをご用意しています。季節に合わせた商品の入れ替えも迅速で、常に新鮮な選択肢をお届けします。お客様の様々なニーズにお応えできるよう、多様なカテゴリーから厳選したアイテムを取り揃えています。</p>'
                },
                {
                  id: 'feature-2',
                  part_id: 'zcode-part-numbered-item',
                  title: '充実のサポート',
                  text: '<p>はじめての方でも、スタッフが丁寧にご案内します。お客様一人ひとりに寄り添ったサービスを心がけており、ご質問やご相談にも迅速に対応いたします。専門知識を持ったスタッフが、最適なソリューションをご提案させていただきます。</p>'
                },
                {
                  id: 'feature-3',
                  part_id: 'zcode-part-numbered-item',
                  title: 'アクセス良好',
                  text: '<p>駅から近く、来店しやすい立地です。主要な交通機関から徒歩圏内にあり、お車でのご来店も可能です。駐車場も完備しており、お買い物やご相談の際にも安心してお越しいただけます。周辺には商業施設も充実しており、お立ち寄りの際にも便利です。</p>'
                }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'section-events-1',
      part_id: 'zcode-part-layout-section',
      title: 'イベント情報',
      subtitle: 'Events',
      show_subtitle: true,
      slots: {
        contents: [
          {
            id: 'event-1',
            part_id: 'zcode-part-event',
            slots: {
              items: [
                {
                  id: 'event-item-1',
                  part_id: 'zcode-part-event-item',
                  date: '2026.01.15',
                  title: 'シーズンキャンペーン',
                  text: '<p>期間限定の特典をご用意しています。この機会にぜひご利用ください。新規のお客様には特別な割引も適用され、お得にお買い物をお楽しみいただけます。キャンペーン期間中は、通常のサービスに加えて追加の特典もご用意しております。詳細については、店舗スタッフまでお気軽にお問い合わせください。</p>',
                  tags: true,
                  slots: {
                    tags: [
                      {
                        id: 'tag-1',
                        part_id: 'zcode-part-tag',
                        text: 'フェア'
                      }
                    ]
                  }
                },
                {
                  id: 'event-item-2',
                  part_id: 'zcode-part-event-item',
                  date: '2026.02.01',
                  title: 'ご相談会',
                  text: '<p>ご希望やお悩みをヒアリングして最適な提案をします。専門スタッフがお客様の状況を詳しくお聞きし、一人ひとりに合わせたプランをご提案いたします。事前予約制となっており、ゆっくりとご相談いただけます。お気軽にご参加ください。当日はお飲み物もご用意しておりますので、リラックスしてお話しいただけます。</p>',
                  tags: true,
                  slots: {
                    tags: [
                      {
                        id: 'tag-2',
                        part_id: 'zcode-part-tag',
                        text: '相談会'
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'section-info-1',
      part_id: 'zcode-part-layout-section',
      title: '店舗情報',
      subtitle: 'Store Information',
      show_subtitle: true,
      slots: {
        contents: [
          {
            id: 'info-1',
            part_id: 'zcode-part-info',
            slots: {
              items: [
                {
                  id: 'info-item-1',
                  part_id: 'zcode-part-info-item',
                  label: '住所',
                  value: '東京都〇〇区〇〇 1-2-3'
                },
                {
                  id: 'info-item-2',
                  part_id: 'zcode-part-info-item',
                  label: '営業時間',
                  value: '10:00〜19:00'
                },
                {
                  id: 'info-item-3',
                  part_id: 'zcode-part-info-item',
                  label: '定休日',
                  value: '水曜'
                },
                {
                  id: 'info-item-4',
                  part_id: 'zcode-part-info-item',
                  label: '電話',
                  value: '03-0000-0000'
                },
                {
                  id: 'info-item-5',
                  part_id: 'zcode-part-info-item',
                  label: 'アクセス',
                  value: '〇〇駅 徒歩5分'
                }
              ]
            }
          }
        ]
      }
    },
    {
      id: 'section-faq-1',
      part_id: 'zcode-part-layout-section',
      title: 'よくある質問',
      subtitle: 'FAQ',
      show_subtitle: true,
      slots: {
        contents: [
          {
            id: 'faq-1',
            part_id: 'zcode-part-faq',
            slots: {
              items: [
                {
                  id: 'faq-item-1',
                  part_id: 'zcode-part-faq-item',
                  question: '予約は必要ですか？',
                  answer:
                    '<p>基本的には予約なしでもご利用いただけますが、混雑状況によってはお待ちいただく場合があります。確実にご案内するため、事前予約をおすすめします。</p>'
                },
                {
                  id: 'faq-item-2',
                  part_id: 'zcode-part-faq-item',
                  question: '支払い方法は何がありますか？',
                  answer:
                    '<p>現金・主要クレジットカード・各種QR決済に対応しています。法人のお客様向けに請求書払いのご相談も可能です。</p>'
                },
                {
                  id: 'faq-item-3',
                  part_id: 'zcode-part-faq-item',
                  question: '当日の持ち物はありますか？',
                  answer:
                    '<p>特別な持ち物は不要です。必要に応じて、本人確認書類やご希望内容が分かるメモがあるとスムーズです。</p>'
                }
              ]
            }
          }
        ]
      }
    }
  ],
  typesCommon: [
    {
      id: 'zcode-common-layout',
      type: 'layout',
      description: 'レイアウト（店舗ページ向け）',
      parts: [
        {
          id: 'zcode-part-layout-kv',
          title: 'layout_store_kv',
          description: 'キービジュアルセクション（店舗）',
          body: `<div class="c-kv">
  <div class="c-kv__image">
    <img class="c-kv__img" src="{$hero_image:img-sample-1:image}" alt="{$hero_image_alt:キービジュアル}">
  </div>
</div>`
        },
        {
          id: 'zcode-part-layout-section',
          title: 'layout_section',
          description: '共通セクション（見出し + コンテンツ）',
          slots: {
            contents: {
              allowedParts: [
                'zcode-part-message',
                'zcode-part-numbered',
                'zcode-part-event',
                'zcode-part-info',
                'zcode-part-faq'
              ]
            }
          },
          body: `<div class="c-section">
  <div class="c-section__head">
    <div class="c-section__title" role="heading" aria-level="2">{$title:セクションタイトル}</div>
    <div class="c-section__subtitle" z-if="show_subtitle">{$subtitle:Subtitle}</div>
  </div>
  <div class="c-section__contents">
    <div class="c-section__items" z-slot="contents"></div>
  </div>
</div>`
        },
        {
          id: 'zcode-part-message',
          slotOnly: true,
          body: `<div class="c-message__text">{$text:メッセージ文:rich}</div>`
        },
        {
          id: 'zcode-part-numbered',
          title: 'numbered',
          description: '数字付きアイテムリスト',
          slotOnly: true,
          slots: {
            items: { allowedParts: ['zcode-part-numbered-item'] }
          },
          body: `<div class="c-numbered">
  <div class="c-numbered__items" z-slot="items"></div>
</div>`
        },
        {
          id: 'zcode-part-numbered-item',
          title: 'numbered_item',
          description: '数字付きアイテム',
          slotOnly: true,
          body: `<div class="c-numbered-item">
  <div class="c-numbered-item__number"></div>
  <div class="c-numbered-item__title" role="heading" aria-level="3">{$title:タイトル}</div>
  <div class="c-numbered-item__text">{$text:説明:rich}</div>
</div>`
        },
        {
          id: 'zcode-part-event',
          title: 'event',
          description: 'イベントリスト',
          slotOnly: true,
          slots: {
            items: { allowedParts: ['zcode-part-event-item'] }
          },
          body: `<div class="c-event">
  <div class="c-event__items" z-slot="items"></div>
</div>`
        },
        {
          id: 'zcode-part-event-item',
          title: 'event_item',
          description: 'イベントアイテム（タグ付き）',
          slotOnly: true,
          slots: {
            tags: { allowedParts: ['zcode-part-tag'] }
          },
          body: `<div class="c-event-item" role="listitem">
  <div class="c-event-item__meta">
    <div class="c-event-item__date" z-if="show_date">{$date:2026.01.01}</div>
    <div class="c-event-item__tags" z-if="show_tags" z-slot="tags"></div>
  </div>
  <div class="c-event-item__title" role="heading" aria-level="3">{$title:タイトル}</div>
  <div class="c-event-item__text">{$text:説明:rich}</div>
  <div class="c-event-item__actions" z-if="show_href">
    <a class="c-link" href="{$href:#}">{$label:詳細}</a>
  </div>
</div>`
        },
        {
          id: 'zcode-part-info',
          title: 'info',
          description: '情報リスト',
          slotOnly: true,
          slots: {
            items: { allowedParts: ['zcode-part-info-item'] }
          },
          body: `<div class="c-info">
  <div class="c-info__items" z-slot="items"></div>
</div>`
        },
        {
          id: 'zcode-part-info-item',
          title: 'info_item',
          description: '情報行アイテム',
          slotOnly: true,
          body: `<div class="c-info-item" role="listitem">
  <div class="c-info-item__label">{$label:ラベル}</div>
  <div class="c-info-item__value">{$value:値}</div>
</div>`
        },
        {
          id: 'zcode-part-tag',
          title: 'tag',
          description: 'タグ',
          slotOnly: true,
          body: `<div class="c-tag">{$text:タグ}</div>`
        },
        {
          id: 'zcode-part-faq',
          title: 'faq',
          description: 'よくある質問（アコーディオン）',
          slotOnly: true,
          slots: {
            items: { allowedParts: ['zcode-part-faq-item'] }
          },
          body: `<div class="c-faq">
  <div class="c-faq__items" z-slot="items"></div>
</div>`
        },
        {
          id: 'zcode-part-faq-item',
          title: 'faq_item',
          description: 'FAQアイテム（Q&A）',
          slotOnly: true,
          body: `<div class="c-faq-item js_toggleArea s_close" role="listitem">
  <button class="c-faq-item__q js_toggleBtn" type="button" aria-expanded="false">
    {$question:質問}
  </button>
  <div class="c-faq-item__a js_toggleContents" style="display:none">
    {$answer:回答:rich}
  </div>
</div>`
        }
      ]
    },
    {
      id: 'zcode-common-heading',
      type: 'heading',
      description: '見出し',
      parts: [
        {
          id: 'zcode-part-heading-h1',
          title: 'heading_h1',
          description: '見出し（H1）',
          body: `<div class="c-heading c-heading--h1">
  <div class="c-heading__title" role="heading" aria-level="1">{$text:見出し}</div>
</div>`
        },
        {
          id: 'zcode-part-heading-h2',
          title: 'heading_h2',
          description: '見出し（H2）',
          body: `<div class="c-heading c-heading--h2">
  <div class="c-heading__title" role="heading" aria-level="2">{$text:見出し}</div>
</div>`
        },
        {
          id: 'zcode-part-heading-h3',
          title: 'heading_h3',
          description: '見出し（H3）',
          body: `<div class="c-heading c-heading--h3">
  <div class="c-heading__title" role="heading" aria-level="3">{$text:見出し}</div>
</div>`
        }
      ]
    },
    {
      id: 'zcode-common-text',
      type: 'text',
      description: '文章',
      parts: [
        {
          id: 'zcode-part-text',
          title: 'text',
          description: '文章（リッチテキスト）',
          body: `<div class="c-text">{$text:本文を入力してください:rich}</div>`
        }
      ]
    },
    {
      id: 'zcode-common-box',
      type: 'box',
      description: 'ボックス',
      parts: [
        {
          id: 'zcode-part-box',
          title: 'box',
          description: 'ボックス（見出し＋文章）',
          body: `<div class="c-box c-box--tone-($tone:neutral|primary|accent)">
  <div class="c-box__inner">
    <div class="c-box__heading">{$heading:ボックス見出し}</div>
    <div class="c-box__body">{$text:ボックス本文:rich}</div>
  </div>
</div>`
        }
      ]
    },
    {
      id: 'zcode-common-media',
      type: 'media',
      description: 'メディア（画像＋コンテンツ）',
      parts: [
        {
          id: 'zcode-part-media',
          title: 'media',
          description: '画像とコンテンツの横並び',
          body: `<div class="c-media c-media--dir-($dir:normal|reverse) c-media--valign-($valign:top|center|bottom)">
  <div class="c-media__image">
    <img class="c-media__img" src="{$image:img-default:image}" alt="{$alt:画像の説明}">
  </div>
  <div class="c-media__content">
    <div class="c-media__heading">{$heading:見出し}</div>
    <div class="c-media__text">{$text:本文:rich}</div>
    <div class="c-media__actions">
      <a class="c-button c-button--style-($style:primary|secondary|text)" href="{$href:#}">{$label:詳しく見る}</a>
    </div>
  </div>
</div>`
        }
      ]
    },
    {
      id: 'zcode-common-image',
      type: 'image',
      description: '画像',
      parts: [
        {
          id: 'zcode-part-image',
          title: 'image',
          description: '画像',
          body: `<div class="c-image c-image--align-($align:left|center|right)">
  <div class="c-image__media">
    <img class="c-image__img" src="{$image:img-default:image}" alt="{$alt:画像の説明}">
  </div>
  <div class="c-image__caption">{$caption:キャプション}</div>
</div>`
        }
      ]
    },
    {
      id: 'zcode-common-table',
      type: 'table',
      description: '表組',
      parts: [
        {
          id: 'zcode-part-table',
          title: 'table',
          description: '表（ヘッダー/行はスロット）',
          slots: {
            header_cells: { allowedParts: ['zcode-part-table-header-cell'] },
            rows: { allowedParts: ['zcode-part-table-row'] }
          },
          body: `<div class="c-table c-table--style-($style:plain|striped|bordered)" role="table">
  <div class="c-table__caption">{$caption:表の説明}</div>
  <div class="c-table__header" role="rowgroup">
    <div class="c-table__row" role="row" z-slot="header_cells"></div>
  </div>
  <div class="c-table__body" role="rowgroup" z-slot="rows"></div>
</div>`
        },
        {
          id: 'zcode-part-table-header-cell',
          title: 'table_header_cell',
          description: 'ヘッダーセル',
          slotOnly: true,
          body: `<div class="c-table__cell c-table__cell--head c-table__cell--align-($align:left|center|right)" role="columnheader">{$text:見出し}</div>`
        },
        {
          id: 'zcode-part-table-row',
          title: 'table_row',
          description: '行',
          slotOnly: true,
          slots: {
            cells: { allowedParts: ['zcode-part-table-cell'] }
          },
          body: `<div class="c-table__row" role="row" z-slot="cells"></div>`
        },
        {
          id: 'zcode-part-table-cell',
          title: 'table_cell',
          description: 'セル',
          slotOnly: true,
          body: `<div class="c-table__cell c-table__cell--align-($align:left|center|right)" role="cell">{$text:セル}</div>`
        }
      ]
    },
    {
      id: 'zcode-common-actions',
      type: 'actions',
      description: 'リンク/ボタン',
      parts: [
        {
          id: 'zcode-part-button',
          title: 'button',
          description: 'ボタン',
          body: `<div class="c-actions c-actions--align-($align:left|center|right)">
  <a class="c-button c-button--style-($style:primary|secondary|text)" href="{$href:#}">{$label:ボタン}</a>
</div>`
        },
        {
          id: 'zcode-part-link',
          title: 'link',
          description: 'テキストリンク',
          body: `<a class="c-link" href="{$href:#}">{$text:リンク}</a>`
        }
      ]
    }
  ],
  typesIndividual: [],
  imagesCommon: [
    {
      id: 'img-default',
      name: 'Default',
      url: '/images/default.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    },
    {
      id: 'img-hero-bg',
      name: 'Hero BG',
      url: '/images/hero-bg.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    },
    {
      id: 'img-sample-1',
      name: 'Sample 1',
      url: '/images/kv_image.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    },
    {
      id: 'img-sample-2',
      name: 'Sample 2',
      url: '/images/sample-2.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    },
    {
      id: 'img-sample-3',
      name: 'Sample 3',
      url: '/images/sample-3.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    },
    {
      id: 'img-page-specific-hero',
      name: 'Page Specific Hero',
      url: '/images/page-specific-hero.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    },
    {
      id: 'img-customer-avatar',
      name: 'Customer Avatar',
      url: '/images/customer-avatar.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    },
    {
      id: 'img-default-avatar',
      name: 'Default Avatar',
      url: '/images/default-avatar.jpg',
      mimeType: 'image/jpeg',
      needsUpload: false
    }
  ],
  imagesIndividual: []
};

// セッションストレージ管理ユーティリティ
const StorageManager = {
  // データをセッションストレージに保存
  save(key, data) {
    try {
      sessionStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error(`Failed to save ${key}:`, e);
      return false;
    }
  },

  // セッションストレージからデータを取得
  load(key, defaultValue = null) {
    try {
      const item = sessionStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error(`Failed to load ${key}:`, e);
      return defaultValue;
    }
  },

  // セッションストレージからデータを削除
  remove(key) {
    try {
      sessionStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error(`Failed to remove ${key}:`, e);
      return false;
    }
  },

  // すべてのデータをクリア
  clear() {
    Object.values(STORAGE_KEYS).forEach((key) => {
      sessionStorage.removeItem(key);
    });
  },

  // サンプルデータをセッションストレージに保存
  saveSampleData() {
    this.save(STORAGE_KEYS.PAGE, SAMPLE_DATA.page);
    this.save(STORAGE_KEYS.PARTS_COMMON, SAMPLE_DATA.typesCommon);
    this.save(STORAGE_KEYS.PARTS_INDIVIDUAL, SAMPLE_DATA.typesIndividual);
    this.save(STORAGE_KEYS.IMAGES_COMMON, SAMPLE_DATA.imagesCommon);
    this.save(STORAGE_KEYS.IMAGES_INDIVIDUAL, SAMPLE_DATA.imagesIndividual);
    return true;
  },

  // セッションストレージからデータを読み込み
  loadData() {
    return {
      page: this.load(STORAGE_KEYS.PAGE, []),
      typesCommon: this.load(STORAGE_KEYS.PARTS_COMMON, []),
      typesIndividual: this.load(STORAGE_KEYS.PARTS_INDIVIDUAL, []),
      imagesCommon: this.load(STORAGE_KEYS.IMAGES_COMMON, []),
      imagesIndividual: this.load(STORAGE_KEYS.IMAGES_INDIVIDUAL, [])
    };
  },

  // Webコンポーネントにデータを適用
  applyToComponent(componentId) {
    const component = document.getElementById(componentId);
    if (!component) {
      console.error(`Component not found: ${componentId}`);
      return false;
    }

    const data = this.loadData();

    component.setAttribute('page', JSON.stringify(data.page));
    component.setAttribute('parts-common', JSON.stringify(data.typesCommon));
    component.setAttribute('parts-individual', JSON.stringify(data.typesIndividual));
    component.setAttribute('images-common', JSON.stringify(data.imagesCommon));
    component.setAttribute('images-individual', JSON.stringify(data.imagesIndividual));

    return true;
  }
};

// 保存/リセットイベントリスナーを設定
function setupSaveResetListeners() {
  // zcode-cmsとzcode-editorの両方に対応
  const components = document.querySelectorAll('zcode-cms, zcode-editor');

  components.forEach((component) => {
    // 保存リクエスト
    component.addEventListener('save-request', (e) => {
      const { source, target } = e.detail;

      // ⚠️ 注意: これは補助的な検証です
      // 完全なセキュリティ保証のためには、サーバー側での検証が必須です
      if (source === 'cms' && (target === 'parts-common' || target === 'parts-individual')) {
        console.warn('[ZeroCode] CMSからはパーツデータの保存はできません');
        return;
      }

      const data = component.getData();

      if (!data) {
        console.warn('[ZeroCode] No data available to save');
        return;
      }

      // ターゲットに応じて適切なデータを保存
      let storageKey;
      let dataToSave;

      switch (target) {
        case 'page':
          storageKey = STORAGE_KEYS.PAGE;
          dataToSave = data.page;

          // 検証: データが存在するか
          if (!dataToSave) {
            console.error(`[ZeroCode] ${target}: data.page が undefined です`);
          } else if (!Array.isArray(dataToSave)) {
            console.error(
              `[ZeroCode] ${target}: data.page が配列ではありません (${typeof dataToSave})`
            );
          }
          break;

        case 'parts-common':
          storageKey = STORAGE_KEYS.PARTS_COMMON;
          dataToSave = data.parts?.common || [];

          // 検証: parts.common が存在するか
          if (!data.parts) {
            console.warn(
              `[ZeroCode] ${target}: data.parts が undefined です。空配列を使用します。`
            );
          } else if (!data.parts.common) {
            console.warn(
              `[ZeroCode] ${target}: data.parts.common が undefined です。空配列を使用します。`
            );
          }
          break;

        case 'parts-individual':
          storageKey = STORAGE_KEYS.PARTS_INDIVIDUAL;
          dataToSave = data.parts?.individual || [];

          // 検証: parts.individual が存在するか
          if (!data.parts) {
            console.warn(
              `[ZeroCode] ${target}: data.parts が undefined です。空配列を使用します。`
            );
          } else if (!data.parts.individual) {
            console.warn(
              `[ZeroCode] ${target}: data.parts.individual が undefined です。空配列を使用します。`
            );
          }
          break;

        case 'images-common':
          storageKey = STORAGE_KEYS.IMAGES_COMMON;
          dataToSave = data.images?.common || [];

          // 検証: images.common が存在するか
          if (!data.images) {
            console.warn(
              `[ZeroCode] ${target}: data.images が undefined です。空配列を使用します。`
            );
          } else if (!data.images.common) {
            console.warn(
              `[ZeroCode] ${target}: data.images.common が undefined です。空配列を使用します。`
            );
          }

          // 画像データの処理について:
          // - 新規追加時は needsUpload: true, mimeType が設定されている
          // - base64形式のurlをS3などにアップロード後、needsUpload: false に更新することを推奨
          // - mimeTypeから拡張子を取得してファイル名を決定可能
          break;

        case 'images-individual':
          storageKey = STORAGE_KEYS.IMAGES_INDIVIDUAL;
          dataToSave = data.images?.individual || [];

          // 検証: images.individual が存在するか
          if (!data.images) {
            console.warn(
              `[ZeroCode] ${target}: data.images が undefined です。空配列を使用します。`
            );
          } else if (!data.images.individual) {
            console.warn(
              `[ZeroCode] ${target}: data.images.individual が undefined です。空配列を使用します。`
            );
          }

          // 画像データの処理について:
          // - 新規追加時は needsUpload: true, mimeType が設定されている
          // - base64形式のurlをS3などにアップロード後、needsUpload: false に更新することを推奨
          // - mimeTypeから拡張子を取得してファイル名を決定可能
          break;

        default:
          console.warn(`[ZeroCode] Unknown save target: ${target}`);
          return;
      }

      // 保存前の最終確認
      if (!storageKey) {
        console.error(`[ZeroCode] ${target}: storageKey が設定されていません`);
        return;
      }

      if (dataToSave === undefined) {
        console.error(`[ZeroCode] ${target}: dataToSave が undefined です`);
        return;
      }

      // 保存実行
      if (StorageManager.save(storageKey, dataToSave)) {
        // 保存完了イベントを発火
        const savedEvent = new CustomEvent('zcode-saved', {
          detail: { target },
          bubbles: true,
          composed: true
        });
        component.dispatchEvent(savedEvent);
      } else {
        console.error(`[ZeroCode] Failed to save ${target}`);
      }
    });
  });
}

// DOMContentLoaded時にイベントリスナーを設定
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupSaveResetListeners);
} else {
  setupSaveResetListeners();
}

// グローバルに公開
window.ZeroCodeCommon = {
  STORAGE_KEYS,
  SAMPLE_DATA,
  StorageManager,
  setupSaveResetListeners
};
