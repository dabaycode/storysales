import React, { useState } from 'react';
import block from 'bem-cn';
import { UserPlan } from '@features/user/types';
import {
  Product,
  ProductFeature,
  ProductPrice,
  fetchCancelSubscription,
  fetchUpdateSubscription,
  useFetchProducts
} from '@features';
import { useSelector } from 'react-redux';
import { API } from '@services';
import { useAppDispatch } from '@store';
import { useGetUserSubscription } from '@hooks';
import { PlansCard } from './_components/PlansCard';
import { PlanCancelModal } from './_components/PlanCancelModal';
import { PlanDowngradeModal } from './_components/PlanDowngradeModal';

import './PlansCards.scss';

const b = block('PlansCards');

interface PlansCardsProps {
  showMode: 'monthly' | 'yearly';
}

export const PlansCards: React.FC<PlansCardsProps> = ({ showMode }) => {
  const userSubcription = useGetUserSubscription();
  const dispatch = useAppDispatch();

  useFetchProducts();

  const [planUngrading, setPlanUngrading] = useState<UserPlan | undefined>();
  const [isCancelModalOpen, setIsCancelModalOpen] = useState<boolean>(false);
  const [downgradablePlan, setDowngradablePlan] = useState<{
    priceId: string;
    plan?: UserPlan;
  }>({
    priceId: '',
    plan: undefined
  });

  const productsStatus = useSelector((store: any) => store.products.status);
  const products = useSelector((store: any) => store.products.products);

  const getSubscriptionAbilities = (product: Product) => {
    if (userSubcription.isSubscribed) {
      return {
        isDowngradable: userSubcription.plan !== UserPlan.INDIE,
        isUpgradable: userSubcription.plan !== UserPlan.BUSINESS && product.name !== UserPlan.INDIE
      };
    }

    return {
      isDowngradable: false,
      isUpgradable: false
    };
  };

  const productsAdopted = products
    .map((product: Product) => ({
      ...product,
      features: product.features.map((feature: ProductFeature) => feature.name),
      prices: {
        monthly: {
          id: product.prices?.find((price: ProductPrice) => price.interval === 'month')?.id,
          amount: product.prices?.find((price: ProductPrice) => price.interval === 'month')
            ?.unitAmount,
          currency: product.prices?.find((price: ProductPrice) => price.interval === 'month')
            ?.currency
        },
        yearly: {
          id: product.prices?.find((price: ProductPrice) => price.interval === 'year')?.id,
          amount: product.prices?.find((price: ProductPrice) => price.interval === 'year')
            ?.unitAmount,
          currency: product.prices?.find((price: ProductPrice) => price.interval === 'year')
            ?.currency
        }
      },
      ...getSubscriptionAbilities(product)
    }))
    .sort((a: any, b: any) => a.prices[showMode].amount - b.prices[showMode].amount);

  const handleBuyClick = async (priceId: string) => {
    const { data } = await API.subscription.checkoutSession({ priceId });

    if (data?.url) {
      window.open(data.url, '_self');
    }
  };

  const handleCancelClick = () => {
    setIsCancelModalOpen(true);
  };

  const handleDowngradeClick = (priceId: string, plan?: UserPlan) => {
    setDowngradablePlan({
      priceId,
      plan: plan ?? UserPlan.FREE
    });
  };

  const handleCancelPlan = async () => {
    await dispatch(fetchCancelSubscription());
    setIsCancelModalOpen(false);
  };

  const handleDowngradePlan = async () => {
    if (downgradablePlan.priceId !== '' && downgradablePlan.plan) {
      const planData = {
        ...downgradablePlan
      };

      setDowngradablePlan({
        priceId: '',
        plan: undefined
      });

      setPlanUngrading(downgradablePlan.plan);

      await dispatch(
        fetchUpdateSubscription({
          priceId: planData.priceId,
          plan: planData.plan as UserPlan
        })
      );

      setPlanUngrading(undefined);
    }
  };

  const handleUpdateClick = async (priceId: string, plan?: UserPlan) => {
    setPlanUngrading(plan);

    await dispatch(
      fetchUpdateSubscription({
        priceId,
        plan: plan ?? UserPlan.FREE
      })
    );

    setPlanUngrading(undefined);
  };

  return (
    <>
      <div className={b('cards')}>
        {productsStatus === 'loading' && (
          <>
            <PlansCard isLoading />
            <PlansCard isLoading />
            <PlansCard isLoading />
          </>
        )}
        {productsAdopted.map((product: any) => (
          <PlansCard
            key={`plan-${product.id}`}
            {...product}
            isActive={userSubcription.plan === product.name && userSubcription.isSubscribed}
            isTrialing={userSubcription.isTrialing}
            isUpgrading={planUngrading === product.name}
            showMode={showMode}
            onBuyClick={handleBuyClick}
            onCancelClick={handleCancelClick}
            onDowngradeClick={handleDowngradeClick}
            onUpgradeClick={handleUpdateClick}
          />
        ))}
      </div>

      <PlanCancelModal
        handleCancelPlan={handleCancelPlan}
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
      />

      <PlanDowngradeModal
        handleDowngradePlan={handleDowngradePlan}
        isOpen={downgradablePlan.priceId !== ''}
        onClose={() =>
          setDowngradablePlan({
            priceId: '',
            plan: undefined
          })
        }
      />
    </>
  );
};
