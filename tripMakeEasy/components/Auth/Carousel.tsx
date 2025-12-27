import { createAuthStyle } from "@/assets/styles/Auth.style";
import { useTheme } from "@/hooks/Theme";
import { View, Text, Image, Dimensions } from "react-native";
import ReanimatedCarousel from "react-native-reanimated-carousel";

const { width, height } = Dimensions.get("window");
const CAROUSEL_HEIGHT = height * 0.6;

const images = [
    "https://picsum.photos/id/1018/800/1200",
    "https://picsum.photos/id/1015/800/1200",
    "https://picsum.photos/id/1016/800/1200",
];

const AuthCarousel = () => {
    const { colors } = useTheme();
    const styles = createAuthStyle(colors);

    return (
        <View style={styles.container}>
            {/* 🔁 IMAGE CAROUSEL */}
            <ReanimatedCarousel
                width={width}
                height={CAROUSEL_HEIGHT}
                data={images}
                autoPlay
                loop
                scrollAnimationDuration={800}
                renderItem={({ item }) => (
                    <Image
                        source={{ uri: item }}
                        style={styles.image}
                    />
                )}
            />

            {/* 📝 FIXED TEXT OVERLAY */}
            <View style={styles.overlay}>
                <Text style={styles.title}>
                    Experience the Wonders{"\n"}of the world
                </Text>
            </View>
        </View>
    );
};

export default AuthCarousel;
