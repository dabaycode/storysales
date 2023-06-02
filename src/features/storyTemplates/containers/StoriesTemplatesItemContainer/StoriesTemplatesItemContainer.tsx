import React, { useCallback, useEffect, useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import './StoriesTemplatesItemContainer.scss';
import { Story, StoryChoosePreview } from '@features';
import { HeaderButton } from '@components';
import { FreshButton } from '@components/_fresh';

const b = block('StoriesTemplatesItemContainer');

const template = {
  id: '124',
  title: 'testTitle',
  description: 'testDescription',
  stories: [
    {
      id: '6467a6a6a171a4727d541057',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [
        {
          id: 'WLelpE0LHa4WabzEedc9kj',
          position: {
            rotate: 0,
            x: 119,
            y: 980,
            width: 843,
            height: 604,
            realWidth: 843,
            realHeight: 619,
            origin: {
              width: 843,
              height: 619,
              x: 119,
              y: 979
            }
          },
          positionLimits: {
            minWidth: 541,
            maxWidth: 1021,
            minHeight: 276,
            isAutoHeight: true,
            isResizableX: true,
            isResizableY: true,
            isRotatable: true
          },
          content: {
            type: 'choose_answer',
            params: {
              text: 'Do you like the app?',
              color: 'black',
              markCorrectAnswer: false,
              answers: [
                {
                  id: 'A',
                  title: 'Answer 1',
                  score: {
                    letter: 'A',
                    points: 0
                  }
                },
                {
                  id: 'B',
                  title: 'Answer 2',
                  score: {
                    letter: 'A',
                    points: 0
                  }
                }
              ],
              correct: 'A',
              isTitleHidden: false
            }
          },
          elementsSize: {
            widget: {
              borderRadius: 44
            },
            header: {
              fontSize: 52,
              paddingTop: 55,
              paddingBottom: 55
            },
            answers: {
              padding: 52
            },
            answer: {
              padding: 33,
              marginBottom: 25
            },
            answerId: {
              width: 77,
              height: 77,
              marginRight: 33,
              fontSize: 44
            },
            answerTitle: {
              fontSize: 44
            }
          }
        }
      ],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 1,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--123',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541058',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 2,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--nyZA',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541059',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541060',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541061',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541062',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541063',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541064',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541065',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541066',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },

    {
      id: '6467a6a6a171a4727d541067',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541068',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    },
    {
      id: '6467a6a6a171a4727d541069',
      createdAt: '2023-05-19T16:41:10.306Z',
      widgets: [],
      background: {
        type: 'gradient',
        value: ['#CE9FFCFF', '#7367F0FF'],
        isFilled: true
      },
      type: 'exist',
      position: 3,
      layerData: {
        layersGroupId: 'q5q80Rty_AY2y5g--ny23',
        positionInGroup: 1,
        score: {
          letter: 'A',
          points: 0
        },
        isDefaultLayer: true
      }
    }
  ]
};

interface StoriesTemplatesItemContainerProps {
  choosenStoriesInit?: Story[];
  onChoose?: (stories: Story[]) => void;
  onBack?: () => void;
}

export const StoriesTemplatesItemContainer: React.FC<StoriesTemplatesItemContainerProps> = ({
  choosenStoriesInit,
  onBack,
  onChoose
}) => {
  const { t } = useTranslation();

  const history = useHistory();

  const handleGoBack = useCallback(() => {
    if (onBack) {
      onBack();
      return;
    }

    history.push('/dashboard/templates/stories');
  }, [onBack]);

  const [choosenStories, setChoosenStories] = useState<Story[]>(choosenStoriesInit ?? []);

  useEffect(() => {
    if (onChoose) {
      onChoose(choosenStories);
    }
  }, [choosenStories, onChoose]);

  const chooseStory = useCallback(
    (story: Story) => {
      if (choosenStories.find((currentStory) => currentStory.id === story.id)) {
        setChoosenStories((prev) => prev.filter((prevStory) => prevStory.id !== story.id));
        return;
      }

      setChoosenStories((prev) => [...prev, story]);
    },
    [choosenStories]
  );

  const chooseAllStories = useCallback(() => {
    if (choosenStories.length) {
      setChoosenStories([]);
      return;
    }

    setChoosenStories(template.stories as Story[]);
  }, [choosenStories.length]);

  return (
    <div className={b()}>
      <div className={b('header')}>
        <div className={b('headerContainer')}>
          <HeaderButton
            color="transparent-black"
            icon="back-fresh"
            iconVariant="editor"
            onClick={handleGoBack}
          >
            {t('editor.header.back')}
          </HeaderButton>

          <h1 className={b('title')}>{template.title}</h1>

          <div className={b('btnContainer')}>
            <FreshButton
              className={b('btn')}
              color="dark-grey"
              size="sm"
              text={t('dashboard.templates.chooseAll')}
              onClick={chooseAllStories}
            />
          </div>
        </div>

        <p className={b('desc')}>{template.description}</p>
      </div>
      <div className={b('storiesContainer')}>
        {template.stories.map((story) => (
          <StoryChoosePreview
            handleChoose={chooseStory}
            isChoosen={!!choosenStories.find((currentStory) => currentStory.id === story.id)}
            story={story as Story}
            template={template as any}
          />
        ))}
      </div>
    </div>
  );
};
