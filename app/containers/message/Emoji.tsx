import React from 'react';

import EmojiComponent from '../../components/Emoji';
import { IMessageEmoji } from './interfaces';

const Emoji = React.memo(
	({ content, standardEmojiStyle, customEmojiStyle, getCustomEmoji }: IMessageEmoji) => {
		return (
			<EmojiComponent
				emoji={content}
				type="auto"
				getCustomEmoji={getCustomEmoji}
				style={getCustomEmoji(content.replace(/^:|:$/g, '')) ? customEmojiStyle : standardEmojiStyle}
			/>
		);
	},
	() => true
);

Emoji.displayName = 'MessageEmoji';

export default Emoji;
