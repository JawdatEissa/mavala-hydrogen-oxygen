import {SkinDiagnosis} from '~/components/SkinDiagnosis';

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'Skin Diagnosis | Mavala Switzerland'},
    {
      name: 'description',
      content:
        'Take our skin diagnosis quiz to discover personalized product recommendations for your skincare needs.',
    },
  ];
};

export default function DiagnosisPage() {
  return <SkinDiagnosis />;
}

/** @typedef {import('./+types/diagnosis').Route} Route */
