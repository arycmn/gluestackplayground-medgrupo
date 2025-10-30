import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ComponentPreviewer } from '@/components/custom/component-previewer';
import { Text } from '@/components/ui/text';
import { Center } from '@/components/ui/center';

export default function ComponentExamples() {
  return (
    <KeyboardAwareScrollView enableAutomaticScroll showsVerticalScrollIndicator={false} className='bg-background-0 flex-1 px-3 pb-6 web:flex-col md:max-w-[1230px] w-full mx-auto'>
      <ComponentPreviewer props={{}} title={"Basic"}>
  {(props) => {
    return <Text>Hello World!</Text>
  }}
</ComponentPreviewer>

      <ComponentPreviewer props={{}} title={"Text Sizes"}>
  {(props) => {
    const sizes = [
                'xs',
                'sm',
                'md',
                'lg',
                'xl',
                '2xl',
                '3xl',
                '4xl',
                '5xl',
                '6xl',
              ];
              return (
                <Center>
                  {sizes.map((size, index) => (
                    <Text size={size} key={index} className="text-center">{size}</Text>
                  ))}
                </Center>
              );
  }}
</ComponentPreviewer>
    </KeyboardAwareScrollView>
  );
}
