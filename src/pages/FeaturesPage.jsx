import { FeatureHero, FeatureDeepDive, SecuritySection } from '../components/FeatureSections';
import Features from '../components/Features';

const FeaturesPage = () => {
    return (
        <div className="pt-20">
            <FeatureHero />
            <FeatureDeepDive />
            <Features />
            <SecuritySection />
        </div>
    );
};

export default FeaturesPage;
