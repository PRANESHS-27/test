export function Lighting() {
  return (
    <>
      <color attach="background" args={['#dbeafe']} />
      <fog attach="fog" args={['#dbeafe', 66, 136]} />

      <hemisphereLight args={['#fffdf7', '#94a3b8', 1.1]} />

      <directionalLight
        position={[32, 46, 28]}
        intensity={1.75}
        color="#fff7ed"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
        shadow-camera-left={-52}
        shadow-camera-right={52}
        shadow-camera-top={52}
        shadow-camera-bottom={-52}
        shadow-camera-near={5}
        shadow-camera-far={125}
      />

      <directionalLight position={[-28, 22, -24]} intensity={0.55} color="#bae6fd" />
    </>
  );
}
