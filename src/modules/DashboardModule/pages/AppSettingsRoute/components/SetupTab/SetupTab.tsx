import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { SupportedLanguages } from 'react-code-blocks/dist/types';
import { CodeSample, FilterControlGroup } from '@components';
import { SelectPlatformOption, SetupPlatformSelect } from './_components';
import './SetupTab.scss';

const b = block('SetupTab');
const s = block('GroupSettingsTab');

interface SolutionConfig {
  desc: string;
  codeBlocks: {
    title?: string;
    code: string;
    language: SupportedLanguages;
  }[];
}

export const SetupTab: React.FC = () => {
  const { t } = useTranslation();
  const [platform, setPlatform] = useState<string>('web');
  const [solution, setSolution] = useState<string>('custom_solution');
  const [currentConfig, setCurrentConfig] = useState<SolutionConfig | null>(null);

  const webSolutions: SelectPlatformOption[] = [
    {
      title: t('dashboard.setup.customSolution'),
      value: 'custom_solution',
      docsLink: 'https://docs.storysdk.com/sdk-integrations/web-sdk#static-html'
    },
    {
      title: 'React',
      value: 'react',
      docsLink: 'https://docs.storysdk.com/sdk-integrations/web-sdk#react'
    },
    {
      title: 'React Native',
      value: 'react_native',
      docsLink: 'https://docs.storysdk.com/sdk-integrations/react-native'
    },
    {
      title: 'Shopify (Liquid)',
      value: 'shopify',
      docsLink: 'https://docs.storysdk.com/sdk-integrations/web-sdk#shopify-liquid'
    }
  ];

  const iosSolutions: SelectPlatformOption[] = [
    {
      title: t('dashboard.stories.title'),
      value: 'stories',
      docsLink: 'https://docs.storysdk.com/sdk-integrations/ios-sdk#setup-story-witget'
    },
    {
      title: t('dashboard.onboardings.onboardings'),
      value: 'onboardings',
      docsLink: 'https://docs.storysdk.com/sdk-integrations/ios-sdk#onboarding'
    }
  ];

  const [options, setOptions] = useState<SelectPlatformOption[]>(webSolutions);

  useEffect(() => {
    setOptions(platform === 'ios' ? iosSolutions : webSolutions);
  }, [platform]);

  const solutionsConfig: {
    [key: string]: {
      [key: string]: SolutionConfig;
    };
  } = {
    web: {
      custom_solution: {
        codeBlocks: [
          {
            title: t('dashboard.setup.solutions.web.customSolution.title1'),
            code: `<!-- First include React -->
<script src="https://unpkg.com/react@17/umd/react.production.min.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js" crossorigin></script>

<!-- Then include StorySDK -->
<script src="https://cdn.jsdelivr.net/npm/@storysdk/core@latest/dist/bundle.umd.js"></script>
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/@storysdk/core@latest/dist/bundle.css"/>`,
            language: 'html'
          },
          {
            title: t('dashboard.setup.solutions.web.customSolution.title2'),
            code: `  <div data-storysdk-token="<SDK_TOKEN_HERE>" style="min-height: 100px;" id="storysdk"></div>`,
            language: 'html'
          }
        ],
        desc: t('dashboard.setup.solutions.web.customSolution.desc')
      },
      react: {
        codeBlocks: [
          {
            code: `import { Story } from "@storysdk/core"; 
import "@storysdk/core/dist/bundle.css";

const ref = useRef(null);

useEffect(() => {
  const story = new Story("SDK_TOKEN");

  const element = ref.current;
  story.renderGroups(element);
}, []);`,
            language: 'jsx'
          }
        ],
        desc: t('dashboard.setup.solutions.web.react.desc')
      },
      react_native: {
        codeBlocks: [
          {
            title: t('dashboard.setup.solutions.web.react_native.title'),
            code: `npm install @storysdk/react-native react-native-webview`,
            language: 'bash'
          },
          {
            title: t('dashboard.setup.solutions.web.react_native.storyTitle'),
            code: `import React, { useState } from 'react';
import { View } from 'react-native';
import { StoryGroups, StoryModal } from '@storysdk/react-native';

const App = () => {
  const [selectedGroupId, setSelectedGroupId] = useState(null);

  return (
    <View style={{ flex: 1 }}>
      // Component for displaying a list of story groups 
      <StoryGroups
        token="YOUR_TOKEN"
        onGroupClick={setSelectedGroupId}
      />

      // Component for displaying stories in a modal window
      <StoryModal
        token="YOUR_TOKEN"
        groupId={selectedGroupId}
        onClose={() => setSelectedGroupId(null)}
      />
    </View>
  );
};

export default App;`,
            language: 'jsx'
          },
          {
            title: t('dashboard.setup.solutions.web.react_native.onboardingTitle'),
            code: `import { StoryModal } from '@storysdk/react-native';

// For onboarding implementation
<StoryModal
  token="YOUR_TOKEN"
  groupId="ONBOARDING_ID" // Use your Onboarding ID here
  onClose={() => setOnboardingComplete(true)}
/>`,
            language: 'jsx'
          }
        ],
        desc: t('dashboard.setup.solutions.web.react_native.desc')
      },
      shopify: {
        codeBlocks: [
          {
            title: t('dashboard.setup.solutions.web.shopify.title1'),
            code: `<!-- First include React -->
<script src="https://unpkg.com/react@17/umd/react.production.min.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@17/umd/react-dom.production.min.js" crossorigin></script>

<!-- Then include StorySDK -->
<script src="https://cdn.jsdelivr.net/npm/@storysdk/core@latest/dist/bundle.umd.js"></script>
<link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/@storysdk/core@latest/dist/bundle.css"/>`,
            language: 'html'
          },
          {
            title: t('dashboard.setup.solutions.web.shopify.title2'),
            code: `{% schema %}
{
  "name": "StorySDK Stories",
  "settings": [
    {
      "type": "text",
      "id": "sdk_token",
      "label": "StorySDK Token",
      "default": "<SDK_TOKEN_HERE>"
    },
    {
      "type": "number",
      "id": "container_height",
      "label": "Container Height (px)",
      "default": 100
    }
  ],
  "presets": [
    {
      "name": "StorySDK Stories",
      "category": "Interactive"
    }
  ]
}
{% endschema %}

<!-- StorySDK container -->
<div 
  data-storysdk-token="{{ section.settings.sdk_token }}" 
  style="min-height: {{ section.settings.container_height }}px;" 
  id="storysdk">
</div>`,
            language: 'html'
          }
        ],
        desc: t('dashboard.setup.solutions.web.shopify.desc')
      }
    },
    ios: {
      stories: {
        codeBlocks: [
          {
            code: `import StorySDK

let storySdk: StorySDK = {
    var config = SRConfiguration(sdkId: "YOUR_SDK_ID")
    config.language = "en"

    return StorySDK(configuration: config)
}()

let widget = SRStoryWidget()
addSubview(widget)`,
            language: 'swift'
          }
        ],
        desc: t('dashboard.setup.solutions.ios.stories.desc')
      },
      onboardings: {
        codeBlocks: [
          {
            code: `import StorySDK

let storySdk: StorySDK = {
    var config = SRConfiguration(sdkId: "YOUR_SDK_ID")
    config.language = "en"

    return StorySDK(configuration: config)
}()

let widget = SRStoryWidget()
addSubview(widget)`,
            language: 'swift'
          }
        ],
        desc: t('dashboard.setup.solutions.ios.onboardings.desc')
      }
    }
  };

  useEffect(() => {
    setSolution(platform === 'ios' ? 'stories' : 'custom_solution');
  }, [platform]);

  useEffect(() => {
    setCurrentConfig(solutionsConfig[platform][solution]);
  }, [platform, solution]);

  return (
    <div className={b()}>
      <div className={s('formHeader')}>
        <h1 className={s('formHeaderTitle')}>{t('dashboard.apps.nav.setup')}</h1>
      </div>

      <FilterControlGroup
        className={b('subtabs')}
        color="pink"
        current={platform}
        items={[
          {
            id: 'web',
            title: 'Web SDK'
          },
          {
            id: 'ios',
            title: 'iOS SDK'
          },
          {
            id: 'android',
            title: 'Android SDK',
            disabled: true
          }
        ]}
        onChange={setPlatform}
      />

      {platform === 'web' && <SetupPlatformSelect options={options} onChange={setSolution} />}

      {currentConfig && (
        <>
          {currentConfig.codeBlocks.map((codeBlock, index) => (
            <div key={`${currentConfig.desc}-${codeBlock.language}-${index}`}>
              {codeBlock.title && <p className={b('codeBlockTitle')}>{codeBlock.title}</p>}
              <CodeSample
                className={
                  index !== currentConfig.codeBlocks.length - 1 ? b('codeSample').toString() : ''
                }
                code={codeBlock.code}
                language={codeBlock.language}
              />
            </div>
          ))}
        </>
      )}

      <p className={b('desc')}>
        {currentConfig?.desc} {t('dashboard.setup.open')}{' '}
        <a
          className={b('descLink')}
          href={
            options.find((option) => option.value === solution)?.docsLink ||
            'https://docs.storysdk.com/'
          }
          rel="noreferrer"
          target="_blank"
        >
          {t('dashboard.setup.documentation')}
        </a>
      </p>

      <div className={b('note')}>☀ {t('dashboard.setup.note')}</div>
    </div>
  );
};
