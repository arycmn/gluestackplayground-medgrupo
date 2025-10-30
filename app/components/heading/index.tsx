import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ComponentPreviewer } from '@/components/custom/component-previewer';
import { Heading } from '@/components/ui/heading';
import { Center } from '@/components/ui/center';

export default function ComponentExamples() {
  return (
    <KeyboardAwareScrollView enableAutomaticScroll showsVerticalScrollIndicator={false} className='bg-background-0 flex-1 px-3 pb-6 web:flex-col md:max-w-[1230px] w-full mx-auto'>
      <ComponentPreviewer props={{}} title={"Basic"}>
  {(props) => {
    return <Heading>I am a Heading</Heading>
  }}
</ComponentPreviewer>

      <ComponentPreviewer props={{}} title={"Heading Sizes"}>
  {(props) => {
    const sizes = [ 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl',
    '4xl', '5xl' ]; 
    return (
    <Center>
      {sizes.map((size, index) => (
      <Heading size={size} key={index}>
        {size}
      </Heading>
      ))}
    </Center>
    );
  }}
</ComponentPreviewer>
    </KeyboardAwareScrollView>
  );
}
