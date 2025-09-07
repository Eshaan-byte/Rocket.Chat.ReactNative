import React, { useContext } from 'react';
import { Text } from 'react-native';
import { Emoji as EmojiProps } from '@rocket.chat/message-parser';

import Plain from '../Plain';
import { useTheme } from '../../../../theme';
import styles from '../../styles';
import EmojiComponent from '../../../../components/Emoji';
import MarkdownContext from '../../contexts/MarkdownContext';
import { useAppSelector } from '../../../../lib/hooks';
import { getUserSelector } from '../../../../selectors/login';
import { useResponsiveLayout } from '../../../../lib/hooks/useResponsiveLayout/useResponsiveLayout';

interface IEmojiProps {
	block: EmojiProps;
	isBigEmoji?: boolean;
	style?: object;
	index?: number;
	isAvatar?: boolean;
}

function getEmojiToken(block: EmojiProps, isAvatar: boolean) {
	if ('unicode' in block) {
		return block.unicode;
	}

	if (isAvatar) {
		return block.value?.value;
	}

	return block?.shortCode ? `:${block.shortCode}:` : `:${block.value?.value}:`;
}

const Emoji = ({ block, isBigEmoji, style = {}, index, isAvatar = false }: IEmojiProps) => {
	const { colors } = useTheme();
	const { getCustomEmoji } = useContext(MarkdownContext);
	const { fontScaleLimited } = useResponsiveLayout();
	const spaceLeft = index && index > 0 ? ' ' : '';
	const convertAsciiEmoji = useAppSelector((state: any) => getUserSelector(state)?.settings?.preferences?.convertAsciiEmoji);

	if ('unicode' in block) {
		return <Text style={[{ color: colors.fontDefault }, isBigEmoji ? styles.textBig : styles.text]}>{block.unicode}</Text>;
	}

	const emojiToken = getEmojiToken(block, isAvatar);
	const isAsciiEmoji = !!block?.shortCode && block.value?.value !== block?.shortCode;
	const displayAsciiEmoji = !convertAsciiEmoji && isAsciiEmoji && !!block.value;

	const avatarStyle = isAvatar ? {
		fontSize: 30 * fontScaleLimited,
		lineHeight: 30 * fontScaleLimited,
		textAlign: 'center' as const,
		textAlignVertical: 'center' as const
	} : {};

	const emojiSize = isBigEmoji ? 30 : 15;

	if (displayAsciiEmoji && block.value) {
		return (
			<Text style={[{ color: colors.fontDefault }, isBigEmoji ? styles.textBig : styles.text, style]}>
				{spaceLeft}
				<Plain value={block.value.value} />
			</Text>
		);
	}

	return (
		<>
			{spaceLeft ? <Text>{spaceLeft}</Text> : null}
			<EmojiComponent
				emoji={emojiToken}
				type="auto"
				getCustomEmoji={getCustomEmoji}
				convertAsciiEmoji={convertAsciiEmoji}
				size={emojiSize}
				style={[style, avatarStyle]}
			/>
		</>
	);
};

export default Emoji;
