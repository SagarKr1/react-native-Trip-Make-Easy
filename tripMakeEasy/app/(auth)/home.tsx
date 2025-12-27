import { View, Text } from 'react-native'
import React from 'react'
import { useTheme } from '@/hooks/Theme'
import { createAuthStyle } from '@/assets/styles/Auth.style'
import Carousel from '@/components/Auth/Carousel'

const home = () => {
    const { colors } = useTheme();
    const styles = createAuthStyle(colors);
    return (
        <View
            style={styles.main}
        >
            <Carousel />
            <View style={styles.homeBody}>
                <View style={styles.homeContain}>
                    <View >
                        <Text>Login</Text>
                    </View>
                    <View>
                        <Text>Sign Up</Text>
                    </View>
                </View>
                <View style={styles.homeORContainer}>
                    <View style={[styles.line, { backgroundColor: colors.border }]} />
                    <Text style={[styles.text, { color: colors.textMuted }]}>OR</Text>
                    <View style={[styles.line, { backgroundColor: colors.border }]} />
                </View>
                <View>
                    <Text>
                        Continue with Google
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default home