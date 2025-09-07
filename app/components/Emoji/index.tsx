import React from 'react';
import { Text, TextStyle, ImageStyle, StyleProp, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';

import { ICustomEmoji, IEmoji, TGetCustomEmoji } from '../../definitions';
import { useAppSelector } from '../../lib/hooks';
import useShortnameToUnicode from '../../lib/hooks/useShortnameToUnicode';
import { useTheme } from '../../theme';

interface IBaseEmojiProps {
	emoji: IEmoji | string;
	size?: number;
	style?: StyleProp<TextStyle | ImageStyle>;
}

interface IStandardEmojiProps extends IBaseEmojiProps {
	type?: 'standard';
	convertAsciiEmoji?: boolean;
}

interface ICustomEmojiOnlyProps extends IBaseEmojiProps {
	type: 'custom';
	customEmoji: ICustomEmoji;
}

interface IAutoDetectEmojiProps extends IBaseEmojiProps {
	type?: 'auto';
	getCustomEmoji?: TGetCustomEmoji;
	convertAsciiEmoji?: boolean;
}

type IEmojiComponentProps = IStandardEmojiProps | ICustomEmojiOnlyProps | IAutoDetectEmojiProps;

const CustomEmojiImage = React.memo(
	({ emoji, style }: { emoji: ICustomEmoji; style: StyleProp<ImageStyle> }) => {
		const baseUrl = useAppSelector(state => state.server.server);
		return (
			<Image
				style={style}
				source={{
					uri: `${baseUrl}/emoji-custom/${encodeURIComponent(emoji.name)}.${emoji.extension}`
				}}
				contentFit='contain'
			/>
		);
	},
	() => true
);

const EmojiComponent: React.FC<IEmojiComponentProps> = props => {
	const { colors } = useTheme();
	const { fontScale } = useWindowDimensions();
	const { formatShortnameToUnicode } = useShortnameToUnicode();

	const getEmojiSize = () => {
		const baseSize = props.size || 15;
		return baseSize * fontScale;
	};

	const renderCustomEmoji = (customEmoji: ICustomEmoji) => {
		const size = getEmojiSize();
		return (
			<CustomEmojiImage
				emoji={customEmoji}
				style={[
					{
						width: size,
						height: size
					},
					props.style
				]}
			/>
		);
	};

	const renderStandardEmoji = (emojiContent: string) => {
		const processedEmoji = emojiContent.startsWith(':') && emojiContent.endsWith(':')
			? emojiContent
			: `:${emojiContent}:`;
		
		const unicodeEmoji = formatShortnameToUnicode(processedEmoji);
		
		return (
			<Text
				style={[
					{
						color: colors.fontDefault,
						fontSize: getEmojiSize()
					},
					props.style as StyleProp<TextStyle>
				]}
			>
				{unicodeEmoji}
			</Text>
		);
	};

	if (props.type === 'custom') {
		return renderCustomEmoji(props.customEmoji);
	}

	if (props.type === 'standard' || !props.getCustomEmoji) {
		const emojiString = typeof props.emoji === 'string' ? props.emoji : props.emoji.name;
		return renderStandardEmoji(emojiString);
	}

	const emojiString = typeof props.emoji === 'string' ? props.emoji : props.emoji.name;
	const cleanedEmojiName = emojiString.replace(/^:|:$/g, '');
	const customEmoji = props.getCustomEmoji(cleanedEmojiName);

	if (customEmoji) {
		return renderCustomEmoji(customEmoji);
	}

	return renderStandardEmoji(emojiString);
};

export default React.memo(EmojiComponent);