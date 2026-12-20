import React, {FC} from 'react';

import DarkVeil from "../effects/DarkVeil";
import {Season} from "../../themes/themes";
import {useTheme} from "../../themes/ThemeContext";
import {usePrefersReducedMotion} from "../../hooks/usePrefersReducedMotion";

// Image de fond d'une saison : src/assets/scenes/<saison>.(webp|png|gif|jpg). Remplacer le fichier suffit.
const scenes = import.meta.glob<string>('../../assets/scenes/*.{webp,png,gif,jpg,jpeg}', {
    eager: true,
    import: 'default',
});

const findScene = (season: Season): string | undefined => {
    const path = Object.keys(scenes).find(file => file.split('/').pop()?.split('.')[0] === season);
    return path ? scenes[path] : undefined;
};

const HeroBackground: FC = () => {
    const {theme} = useTheme();
    const reducedMotion = usePrefersReducedMotion();

    if (theme.id === 'classic') {
        return (
            <div className="darkveil_box">
                {!reducedMotion && (
                    <DarkVeil
                        hueShift={82}
                        noiseIntensity={0.2}
                        scanlineIntensity={1}
                        speed={3}
                        scanlineFrequency={2.5}
                        warpAmount={5}
                    />
                )}
            </div>
        );
    }

    // Sans image pour la saison, seul le fond dégradé du thème s'affiche.
    const scene = findScene(theme.id);
    return scene
        ? <img className="hero-scene" src={scene} alt={`Illustration ${theme.label.toLowerCase()} : Guillaume code à son bureau`} />
        : null;
};

export default HeroBackground;
