import React from 'react';

import EmojiComponent from '../../components/Emoji';
import styles from './styles';
import { IEmojiProps } from './interfaces';

export const Emoji = ({ emoji }: IEmojiProps): React.ReactElement => {
	if (typeof emoji === 'string') {
		return (
			<EmojiComponent
				emoji={emoji}
				type="standard"
				style={styles.categoryEmoji}
			/>
		);
	}
	
	return (
		<EmojiComponent
			emoji={emoji.name}
			type="custom"
			customEmoji={emoji}
			style={styles.customCategoryEmoji}
		/>
	);
};
